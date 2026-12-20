/** Halaman koleksi: grid media milik user beserta tombol hapus. */

import { ROUTES } from '../lib/config.js';
import { el, escapeHtml } from '../lib/dom.js';
import { emit } from '../lib/store.js';
import { cardTemplate, skeletonCards } from './catalog.js';
import { bindPagination, disablePagination, renderPagination } from './pagination.js';

/**
 * @param {object[]} media
 * @param {{current_page: number, last_page: number, total: number}} meta
 */
export function renderCollection(media, meta) {
    el('collection-total').textContent = meta.total > 0 ? `${meta.total} judul tersimpan` : '';
    renderPagination('collection', meta);

    if (media.length === 0) {
        el('collection-grid').innerHTML = `
            <div class="col-span-full py-8">
                <p class="text-xl font-semibold">Belum ada yang disimpan</p>
                <p class="mb-6 mt-2 max-w-[46ch] text-neutral-300">Buka salah satu judul di katalog, lalu tekan "Tambah ke koleksi". Judulnya akan muncul di sini.</p>
                <a href="${ROUTES.home}#media" class="btn btn-primary px-6">Jelajahi katalog</a>
            </div>
        `;
        return;
    }

    el('collection-grid').innerHTML = media.map((item) => `
        <div class="flex min-w-0 flex-col justify-between gap-3">
            ${cardTemplate(item)}
            <button type="button" data-remove="${item.id}" aria-label="Hapus ${escapeHtml(item.title)} dari koleksi" class="btn btn-secondary w-full px-3">Hapus</button>
        </div>
    `).join('');
}

export function setCollectionLoading(isLoading) {
    const grid = el('collection-grid');
    const hasCards = grid.querySelector('[data-detail]') !== null;

    if (isLoading && !hasCards) grid.innerHTML = skeletonCards(5);
    if (!isLoading && grid.querySelector('.skeleton')) grid.innerHTML = '';
    grid.classList.toggle('opacity-50', isLoading && hasCards);

    if (isLoading) disablePagination('collection');
}

export function bindCollection() {
    el('collection-grid').addEventListener('click', (event) => {
        const remove = event.target.closest('[data-remove]');
        if (remove) {
            emit('collection:remove', { id: Number(remove.dataset.remove), button: remove });
            return;
        }

        const card = event.target.closest('[data-detail]');
        if (card) emit('detail:open', Number(card.dataset.detail));
    });

    bindPagination('collection');
}
