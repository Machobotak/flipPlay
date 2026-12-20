/** Halaman yang butuh login, tujuan setelah login, dan filter katalog di URL. */

import { ROUTES, TYPE_LABEL } from './config.js';
import { isCreator } from './store.js';

/** Nilai `next` yang dikenal; nilai lain diabaikan agar tidak menjadi redirect terbuka. */
const PROTECTED_PAGES = {
    collection: ROUTES.collection,
    studio: ROUTES.studio,
};

function currentProtectedPage() {
    return Object.keys(PROTECTED_PAGES).find((page) => window.location.pathname === PROTECTED_PAGES[page]) ?? null;
}

export function isProtectedPage() {
    return currentProtectedPage() !== null;
}

/** URL login yang mengingat halaman terproteksi yang sedang dibuka. */
export function loginUrl() {
    const page = currentProtectedPage();
    return page ? `${ROUTES.login}?next=${page}` : ROUTES.login;
}

export function wantsStudio() {
    return new URLSearchParams(window.location.search).get('next') === 'studio';
}

/** Tujuan setelah login: halaman di `next` bila boleh dibuka, selain itu beranda. */
export function afterLoginUrl() {
    if (wantsStudio() && !isCreator()) return ROUTES.home;

    const next = new URLSearchParams(window.location.search).get('next');
    return Object.hasOwn(PROTECTED_PAGES, next) ? PROTECTED_PAGES[next] : ROUTES.home;
}

/** @returns {{search: string, type: string|null, genre: string|null, page: number}} */
export function readFilterFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type');

    return {
        search: (params.get('search') ?? '').trim(),
        type: Object.hasOwn(TYPE_LABEL, type) ? type : null,
        genre: params.get('genre') || null,
        page: Math.max(1, Number.parseInt(params.get('page'), 10) || 1),
    };
}

/** Simpan filter di URL agar bertahan saat halaman dimuat ulang atau dibagikan. */
export function writeFilterToUrl({ search, type, genre, page }) {
    const params = new URLSearchParams();

    if (search) params.set('search', search);
    if (type) params.set('type', type);
    if (genre) params.set('genre', genre);
    if (page > 1) params.set('page', page);

    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
}
