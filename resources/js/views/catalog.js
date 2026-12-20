/** Bagian katalog: grid poster, pencarian, filter jenis dan genre. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml, placeholderIcon } from '../lib/dom.js';
import { emit, hasActiveFilter, setFilter, state } from '../lib/store.js';
import { bindPagination, disablePagination } from './pagination.js';

export function renderGrid() {
    const grid = el('media-grid');

    if (state.media.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-16 text-center">
                <p class="text-lg font-semibold">Tidak ada judul yang cocok</p>
                <p class="mt-1 text-sm text-neutral-300">${hasActiveFilter() ? 'Coba kata kunci lain atau hapus filternya.' : 'Katalog masih kosong.'}</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = state.media.map(cardTemplate).join('');
}

/** Kartu berupa tombol agar bisa dibuka lewat keyboard. */
export function cardTemplate(item) {
    const thumb = item.thumbnail_url
        ? `<img src="${escapeHtml(item.thumbnail_url)}" alt="" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-300 group-hover:scale-105">`
        : `<span class="flex h-full w-full items-center justify-center">${placeholderIcon()}</span>`;

    return `
        <button type="button" class="group block w-full min-w-0 rounded-lg text-left" data-detail="${item.id}">
            <span class="block aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">${thumb}</span>
            <span class="mt-2.5 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-orange-400">${escapeHtml(item.title)}</span>
            <span class="mt-0.5 block truncate text-sm text-neutral-400">${TYPE_LABEL[item.type] || escapeHtml(item.type)} &middot; ${escapeHtml(item.genre)}</span>
        </button>
    `;
}

/** Kerangka kartu selama data pertama dimuat. */
export function skeletonCards(count = 10) {
    return `
        <div aria-hidden="true">
            <div class="skeleton aspect-[2/3]"></div>
            <div class="skeleton mt-3 h-4 w-4/5"></div>
            <div class="skeleton mt-2 h-3.5 w-1/2"></div>
        </div>
    `.repeat(count);
}

/** Samakan kontrol filter, navbar, dan tombol hapus dengan state. */
export function renderFilters() {
    const { search, type, genre } = state.filter;

    if (el('search-input').value.trim() !== search) el('search-input').value = search;

    document.querySelectorAll('#type-pills [data-type]').forEach((pill) => {
        pill.setAttribute('aria-pressed', String((type ?? '') === pill.dataset.type));
    });

    const genres = genre && !state.genres.includes(genre) ? [genre, ...state.genres] : state.genres;
    el('genre-filter').innerHTML = `
        <option value="">Semua genre</option>
        ${genres.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('')}
    `;
    el('genre-filter').value = genre ?? '';

    document.querySelectorAll('.nav-link[data-nav]').forEach((link) => {
        if (link.dataset.nav === (type ?? 'home')) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    el('reset-filter').classList.toggle('hidden', !hasActiveFilter());
}

export function renderCatalog() {
    renderFilters();
    renderGrid();
}

/** @param {number} total */
export function renderCatalogTotal(total) {
    el('catalog-total').textContent = `${total} judul`;
}

export function setLoading(isLoading) {
    const grid = el('media-grid');
    const hasCards = grid.querySelector('[data-detail]') !== null;

    grid.setAttribute('aria-busy', String(isLoading));
    grid.classList.toggle('opacity-50', isLoading && hasCards);

    if (isLoading && !hasCards) grid.innerHTML = skeletonCards();
    if (isLoading) disablePagination('catalog');
}

export function setCatalogError(message) {
    el('error-message').textContent = message ?? '';
    el('catalog-error').classList.toggle('hidden', !message);

    // Kerangka tidak boleh terus berdenyut bila data gagal dimuat.
    if (message && !el('media-grid').querySelector('[data-detail]')) el('media-grid').innerHTML = '';
}

export function scrollToCatalog() {
    el('media').scrollIntoView();
}

function applyFilter(patch) {
    setFilter(patch);
    renderFilters();
    emit('catalog:reload');
}

export function bindCatalog() {
    // Satu listener untuk seluruh grid, bukan satu per kartu.
    el('media-grid').addEventListener('click', (event) => {
        const card = event.target.closest('[data-detail]');
        if (card) emit('detail:open', Number(card.dataset.detail));
    });

    let searchTimer = null;
    el('search-input').addEventListener('input', (event) => {
        const search = event.target.value.trim();

        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => applyFilter({ search }), 300);
    });

    el('type-pills').addEventListener('click', (event) => {
        const pill = event.target.closest('[data-type]');
        if (pill) applyFilter({ type: pill.dataset.type || null });
    });

    el('genre-filter').addEventListener('change', (event) => applyFilter({ genre: event.target.value || null }));

    el('reset-filter').addEventListener('click', () => {
        clearTimeout(searchTimer);
        el('search-input').value = '';
        applyFilter({ search: '', type: null, genre: null });
        el('search-input').focus({ preventScroll: true });
    });

    el('catalog-retry').addEventListener('click', () => emit('catalog:reload'));

    // Di beranda, tautan navbar cukup mengganti filter tanpa memuat ulang halaman.
    document.querySelectorAll('[data-nav]').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;

            event.preventDefault();
            clearTimeout(searchTimer);

            const isHome = link.dataset.nav === 'home';
            applyFilter({ search: '', type: isHome ? null : link.dataset.nav, genre: null });

            if (isHome) {
                window.scrollTo({ top: 0 });
            } else {
                scrollToCatalog();
            }
        });
    });

    bindPagination('catalog');
    renderFilters();
}
