/** Modal detail media: ringkasan + tombol koleksi. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml, placeholderIcon } from '../lib/dom.js';
import { state } from '../lib/store.js';
import { showModal } from './modal.js';

/**
 * @param {object} media
 * @param {{onAdd: Function, onRemove: Function, onLoginRequired: Function}} actions
 */
export function renderDetail(media, actions) {
    const owners = Array.isArray(media.users) ? media.users : [];

    el('detail-content').innerHTML = `
        <div class="flex gap-5">
            ${thumbnailTemplate(media)}
            <div class="min-w-0 flex-1 space-y-2">
                <h2 class="text-2xl font-bold">${escapeHtml(media.title)}</h2>
                <p class="text-sm text-neutral-400">${escapeHtml(media.genre)} &middot; ${TYPE_LABEL[media.type] || media.type}</p>
                <p class="text-sm text-neutral-300">Studio: ${escapeHtml(media.studio || '-')}</p>
                <p class="text-sm text-neutral-300">Episode: ${media.total_episodes ?? '-'}</p>
                <p class="text-sm text-neutral-300">${owners.length} pemilik koleksi</p>
            </div>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-neutral-300">${media.synopsis ? escapeHtml(media.synopsis) : 'Belum ada sinopsis.'}</p>
    `;

    const button = el('detail-collection-btn');
    const inCollection = state.user !== null && owners.some((owner) => owner.id === state.user.id);

    if (!state.user) {
        button.textContent = 'Login untuk menambah ke koleksi';
        button.onclick = actions.onLoginRequired;
    } else if (inCollection) {
        button.textContent = 'Hapus dari koleksi';
        button.onclick = () => actions.onRemove(media.id);
    } else {
        button.textContent = 'Tambah ke koleksi';
        button.onclick = () => actions.onAdd(media.id);
    }

    showModal('detail-modal');
}

function thumbnailTemplate(media) {
    return media.thumbnail_url
        ? `<img src="${escapeHtml(media.thumbnail_url)}" alt="${escapeHtml(media.title)}" class="aspect-[2/3] w-full max-w-[200px] rounded-lg object-cover">`
        : `<div class="flex aspect-[2/3] w-full max-w-[200px] items-center justify-center rounded-lg bg-neutral-800">${placeholderIcon()}</div>`;
}
