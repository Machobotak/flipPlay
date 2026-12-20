/** Halaman creator: profil, daftar media, paginasi, dan modal form tambah/edit. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml, placeholderIcon } from '../lib/dom.js';
import { emit } from '../lib/store.js';
import { hideModal, showModal } from './modal.js';
import { bindPagination, disablePagination, renderPagination } from './pagination.js';

const FORM_MODAL = 'studio-modal';

const SKELETON_ROWS = `
    <div aria-hidden="true" class="flex items-center gap-4 py-3">
        <div class="skeleton h-[4.5rem] w-12"></div>
        <div class="flex-1">
            <div class="skeleton h-4 w-48 max-w-full"></div>
            <div class="skeleton mt-2.5 h-3.5 w-32 max-w-full"></div>
        </div>
    </div>
`.repeat(5);

/** Object URL pratinjau file yang baru dipilih; perlu dilepas setelah dipakai. */
let previewUrl = null;

export function renderCreatorProfile(user) {
    el('creator-name').textContent = user.name;
    el('creator-email').textContent = user.email;
    el('creator-identity').classList.remove('invisible');
}

export function renderStudioList(media) {
    const container = el('studio-list');

    if (media.length === 0) {
        container.innerHTML = `
            <div class="py-14 text-center">
                <p class="text-lg font-semibold">Tidak ada media di sini</p>
                <p class="mt-1 text-sm text-neutral-300">Ubah pencarian atau filternya, atau tambahkan media baru.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = media.map(rowTemplate).join('');
}

function rowTemplate(item) {
    const cover = item.thumbnail_url
        ? `<img src="${escapeHtml(item.thumbnail_url)}" alt="" loading="lazy" class="h-full w-full object-cover">`
        : `<div class="flex h-full w-full items-center justify-center">${placeholderIcon()}</div>`;
    const details = [item.studio, item.total_episodes ? `${item.total_episodes} episode` : null].filter(Boolean).join(' · ');

    return `
        <article class="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 py-3 sm:flex-nowrap">
            <div class="h-[4.5rem] w-12 shrink-0 overflow-hidden rounded-md bg-neutral-800">${cover}</div>
            <div class="min-w-0 flex-1">
                <h3 class="truncate font-semibold">${escapeHtml(item.title)}</h3>
                <p class="truncate text-sm text-neutral-300">${TYPE_LABEL[item.type] || escapeHtml(item.type)} &middot; ${escapeHtml(item.genre)}</p>
                <p class="truncate text-sm text-neutral-400">${escapeHtml(details)}</p>
            </div>
            <div class="flex shrink-0 gap-1 max-sm:w-full max-sm:pl-16">
                <button type="button" data-edit="${item.id}" aria-label="Edit ${escapeHtml(item.title)}" class="btn btn-secondary px-4">Edit</button>
                <button type="button" data-delete="${item.id}" aria-label="Hapus ${escapeHtml(item.title)}" class="btn btn-quiet-danger px-4">Hapus</button>
            </div>
        </article>
    `;
}

/** @param {{current_page: number, last_page: number, total: number}} meta */
export function renderStudioPagination(meta) {
    el('studio-total').textContent = `${meta.total} media`;
    renderPagination('studio', meta);
}

export function setStudioLoading(isLoading) {
    const list = el('studio-list');
    const hasRows = list.querySelector('[data-edit]') !== null;

    if (isLoading && !hasRows) list.innerHTML = SKELETON_ROWS;
    if (!isLoading && list.querySelector('.skeleton')) list.innerHTML = '';
    list.classList.toggle('opacity-50', isLoading && hasRows);

    if (isLoading) disablePagination('studio');
}

function setPreview(url) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;

    const preview = el('studio-preview');
    preview.classList.toggle('hidden', !url);

    if (url) {
        preview.src = url;
    } else {
        preview.removeAttribute('src');
    }
}

/** Buka form kosong untuk tambah, atau terisi untuk edit bila `item` diberikan. */
export function openStudioForm(item = null) {
    el('studio-form').reset();
    el('studio-title').value = item?.title ?? '';
    el('studio-type').value = item?.type ?? 'anime';
    el('studio-genre').value = item?.genre ?? '';
    el('studio-studio').value = item?.studio ?? '';
    el('studio-episodes').value = item?.total_episodes ?? '';
    el('studio-synopsis').value = item?.synopsis ?? '';
    el('studio-form-title').textContent = item ? 'Edit Media' : 'Tambah Media';
    el('studio-submit').textContent = item ? 'Simpan Perubahan' : 'Simpan Media';
    setPreview(item?.thumbnail_url ?? null);
    showModal(FORM_MODAL);
    el('studio-title').focus();
}

/** Genre yang sudah dipakai ditawarkan sebagai saran agar penulisannya seragam. */
export function renderGenreOptions(genres) {
    el('studio-genre-options').innerHTML = genres.map((genre) => `<option value="${escapeHtml(genre)}"></option>`).join('');
}

export function closeStudioForm() {
    hideModal(FORM_MODAL);
    setPreview(null);
}

/** Form tidak boleh ditutup selama penyimpanan berjalan. */
function requestClose() {
    if (!el('studio-submit').disabled) emit('studio:cancel');
}

/** Kumpulkan isian form menjadi FormData sesuai kontrak API. */
export function readStudioForm() {
    const form = new FormData();
    form.append('title', el('studio-title').value.trim());
    form.append('type', el('studio-type').value);
    form.append('genre', el('studio-genre').value.trim());

    [['studio', 'studio-studio'], ['total_episodes', 'studio-episodes'], ['synopsis', 'studio-synopsis']].forEach(([field, id]) => {
        // Nilai kosong tetap dikirim (menjadi null di backend) agar isian lama bisa dihapus.
        form.append(field, el(id).value.trim());
    });

    const file = el('studio-thumbnail').files[0];
    if (file) form.append('thumbnail', file);

    return form;
}

export function bindStudio() {
    // Satu listener untuk seluruh daftar, bukan satu per baris.
    el('studio-list').addEventListener('click', (event) => {
        const edit = event.target.closest('[data-edit]');
        if (edit) {
            emit('studio:edit', Number(edit.dataset.edit));
            return;
        }

        const remove = event.target.closest('[data-delete]');
        if (remove) emit('studio:delete', { id: Number(remove.dataset.delete), button: remove });
    });

    let searchTimer = null;
    el('studio-search').addEventListener('input', (event) => {
        const search = event.target.value.trim();
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => emit('studio:filter', { search }), 300);
    });
    el('studio-filter-type').addEventListener('change', (event) => {
        emit('studio:filter', { type: event.target.value || null });
    });

    bindPagination('studio');

    el('studio-create').addEventListener('click', () => emit('studio:create'));
    el('studio-cancel').addEventListener('click', requestClose);
    el(FORM_MODAL).addEventListener('cancel', (event) => {
        // Pemilih file juga mengirim event cancel yang merambat ke dialog.
        if (event.target !== el(FORM_MODAL)) return;

        event.preventDefault();
        requestClose();
    });

    el('studio-form').addEventListener('input', () => el('studio-error').classList.add('hidden'));
    el('studio-thumbnail').addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        setPreview(url);
        previewUrl = url;
    });
}
