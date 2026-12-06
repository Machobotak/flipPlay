/** Bagian katalog: grid poster, pencarian, dan pill filter. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml, placeholderIcon } from '../lib/dom.js';
import { emit, on, setFilter, state } from '../lib/store.js';

export function renderGrid() {
    const grid = el('media-grid');
    const items = state.media.filter(matchFilter);

    if (items.length === 0) {
        grid.innerHTML = '<p class="col-span-full py-10 text-center text-neutral-400">Tidak ada media yang ditemukan.</p>';
        return;
    }

    grid.innerHTML = items.map(cardTemplate).join('');
}

function cardTemplate(item) {
    const thumb = item.thumbnail_url
        ? `<img src="${escapeHtml(item.thumbnail_url)}" alt="${escapeHtml(item.title)}" class="h-full w-full object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-75">`
        : `<div class="flex h-full w-full items-center justify-center bg-neutral-800 transition duration-300 group-hover:scale-105 group-hover:brightness-75">${placeholderIcon()}</div>`;

    return `
        <article class="group cursor-pointer" data-detail="${item.id}">
            <div class="aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">${thumb}</div>
            <div class="mt-2 space-y-1">
                <h3 class="truncate text-sm font-medium">${escapeHtml(item.title)}</h3>
                <p class="truncate text-xs text-neutral-400">${escapeHtml(item.genre)}</p>
                <span class="inline-block rounded-full bg-orange-500/15 px-2 py-0.5 text-[11px] font-medium text-orange-400">${TYPE_LABEL[item.type] || item.type}</span>
            </div>
        </article>
    `;
}

function matchFilter(item) {
    const query = state.filter.search.trim().toLowerCase();
    const matchesSearch = !query || item.title.toLowerCase().includes(query);
    const matchesType = !state.filter.type || item.type === state.filter.type;
    const matchesGenre = !state.filter.genre || item.genre === state.filter.genre;
    return matchesSearch && matchesType && matchesGenre;
}

export function renderTypePills() {
    document.querySelectorAll('#type-pills [data-type]').forEach((pill) => {
        const active = state.filter.type === pill.dataset.type;
        pill.classList.toggle('bg-orange-500', active);
        pill.classList.toggle('text-white', active);
        pill.classList.toggle('border-orange-500', active);
    });
}

export function renderGenrePills() {
    const container = el('genre-pills');
    const genres = [...new Set(state.media.map((item) => item.genre).filter(Boolean))].sort();

    container.innerHTML = genres.map((genre) => `
        <button type="button" data-genre="${escapeHtml(genre)}" class="rounded-full border border-neutral-600 px-4 py-2 text-sm text-neutral-200 transition hover:bg-neutral-700">${escapeHtml(genre)}</button>
    `).join('');

    container.querySelectorAll('[data-genre]').forEach((pill) => {
        const active = state.filter.genre === pill.dataset.genre;
        pill.classList.toggle('bg-orange-500', active);
        pill.classList.toggle('text-white', active);
        pill.classList.toggle('border-orange-500', active);
    });
}

export function renderCatalog() {
    renderTypePills();
    renderGenrePills();
    renderGrid();
}

export function resetFilters() {
    setFilter({ search: '', type: null, genre: null });
    el('search-input').value = '';
    renderCatalog();
}

export function setLoading(isLoading) {
    el('loading').classList.toggle('hidden', !isLoading);
}

export function bindCatalog() {
    // Satu listener untuk seluruh grid, bukan satu per kartu.
    el('media-grid').addEventListener('click', (event) => {
        const card = event.target.closest('[data-detail]');
        if (card) emit('detail:open', Number(card.dataset.detail));
    });

    let searchTimer = null;
    el('search-input').addEventListener('input', (event) => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            setFilter({ search: event.target.value });
            renderGrid();
        }, 300);
    });

    document.querySelectorAll('#type-pills [data-type]').forEach((pill) => {
        pill.addEventListener('click', () => {
            setFilter({ type: state.filter.type === pill.dataset.type ? null : pill.dataset.type });
            renderTypePills();
            renderGrid();
        });
    });

    el('genre-pills').addEventListener('click', (event) => {
        const pill = event.target.closest('[data-genre]');
        if (!pill) return;
        setFilter({ genre: state.filter.genre === pill.dataset.genre ? null : pill.dataset.genre });
        renderGenrePills();
        renderGrid();
    });

    el('reset-filter').addEventListener('click', resetFilters);

    document.querySelectorAll('[data-nav]').forEach((link) => {
        link.addEventListener('click', () => {
            el('mobile-menu').classList.add('hidden');
            const type = link.dataset.nav;
            setFilter({ search: '', type: type === 'home' ? null : type, genre: null });
            el('search-input').value = '';
            renderCatalog();
        });
    });

    on('media:changed', renderCatalog);
}
