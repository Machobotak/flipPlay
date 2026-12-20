/** Modal detail media: ringkasan + tombol koleksi. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml, placeholderIcon } from '../lib/dom.js';
import { state } from '../lib/store.js';
import { showModal } from './modal.js';

/** Susunan yang sama untuk kerangka dan isi agar ukuran modal tidak melompat. */
const LAYOUT = 'grid grid-cols-[7rem_1fr] gap-5 sm:grid-cols-[14rem_1fr] sm:gap-7';

/** Tampilkan modal detail dalam keadaan memuat sebelum data datang. */
export function showDetailLoading() {
    el('detail-content').innerHTML = `
        <div class="${LAYOUT}">
            <div class="skeleton aspect-[2/3]"></div>
            <div>
                <p class="sr-only">Memuat detail media...</p>
                <div class="skeleton h-7 w-3/5"></div>
                <div class="skeleton mt-4 h-4 w-2/5"></div>
                <div class="skeleton mt-8 h-4 w-11/12"></div>
                <div class="skeleton mt-3 h-4 w-4/5"></div>
            </div>
        </div>
    `;

    const button = el('detail-collection-btn');
    button.disabled = true;
    button.textContent = 'Memuat...';
    button.onclick = null;

    showModal('detail-modal');
}

/**
 * @param {object} media
 * @param {{onAdd: Function, onRemove: Function, onLoginRequired: Function}} actions
 */
export function renderDetail(media, actions) {
    const owners = Array.isArray(media.users) ? media.users : [];
    const synopsis = media.synopsis ? escapeHtml(media.synopsis) : 'Belum ada sinopsis.';

    el('detail-content').innerHTML = `
        <div class="${LAYOUT}">
            ${thumbnailTemplate(media)}
            <div class="min-w-0">
                <h2 class="break-words pr-10 text-xl font-bold leading-tight tracking-tight sm:text-3xl">${escapeHtml(media.title)}</h2>
                <p class="mt-1.5 text-sm text-neutral-300">${TYPE_LABEL[media.type] || escapeHtml(media.type)} &middot; ${escapeHtml(media.genre)}</p>
                <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm sm:mt-5">${factsTemplate(media, owners.length)}</dl>
                <p class="mt-5 hidden leading-relaxed text-neutral-200 sm:block">${synopsis}</p>
            </div>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-neutral-200 sm:hidden">${synopsis}</p>
    `;

    const button = el('detail-collection-btn');
    const inCollection = state.user !== null && owners.some((owner) => owner.id === state.user.id);

    // showDetailLoading menonaktifkan tombol; aktifkan lagi sesuai aksi berikutnya.
    button.disabled = false;
    button.classList.toggle('btn-primary', !inCollection);
    button.classList.toggle('btn-secondary', inCollection);

    if (!state.user) {
        button.textContent = 'Masuk untuk menyimpan';
        button.onclick = actions.onLoginRequired;
    } else if (inCollection) {
        button.textContent = 'Hapus dari koleksi';
        bindBusyAction(button, () => actions.onRemove(media.id), 'Menghapus...');
    } else {
        button.textContent = 'Tambah ke koleksi';
        bindBusyAction(button, () => actions.onAdd(media.id), 'Menambahkan...');
    }
}

/** Hanya fakta yang tersedia; film tidak punya jumlah episode. */
function factsTemplate(media, ownerCount) {
    return [
        ['Studio', media.studio],
        ['Episode', media.total_episodes],
        ['Disimpan', ownerCount > 0 ? `${ownerCount} orang` : null],
    ]
        .filter(([, value]) => value)
        .map(([label, value]) => `<dt class="text-neutral-400">${label}</dt><dd class="min-w-0 break-words">${escapeHtml(value)}</dd>`)
        .join('');
}

/** Nonaktifkan tombol koleksi selama request agar tidak dobel kirim. */
function bindBusyAction(button, action, busyLabel) {
    const label = button.textContent;

    button.onclick = async () => {
        button.disabled = true;
        button.textContent = busyLabel;

        try {
            await action();
        } finally {
            button.disabled = false;

            // renderDetail bisa sudah memasang label baru; jangan timpa.
            if (button.textContent === busyLabel) button.textContent = label;
        }
    };
}

function thumbnailTemplate(media) {
    return media.thumbnail_url
        ? `<img src="${escapeHtml(media.thumbnail_url)}" alt="Poster ${escapeHtml(media.title)}" class="aspect-[2/3] w-full rounded-lg object-cover">`
        : `<div class="flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-neutral-800">${placeholderIcon()}</div>`;
}
