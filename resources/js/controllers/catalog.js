/** Alur data katalog: muat media per halaman dengan filter server-side. */

import * as mediaApi from '../api/media.js';
import { readFilterFromUrl, writeFilterToUrl } from '../lib/navigation.js';
import { on, setFilter, setGenres, setMedia, state } from '../lib/store.js';
import { renderCatalog, renderCatalogTotal, scrollToCatalog, setCatalogError, setLoading } from '../views/catalog.js';
import { hideDeckIfEmpty, renderDeck } from '../views/deck.js';
import { renderPagination } from '../views/pagination.js';

/** Buang respons lama bila filter diubah sebelum request sebelumnya selesai. */
let loadSequence = 0;

/** Meta paginasi terakhir yang berhasil dimuat. */
let currentMeta = null;

export async function loadCatalog() {
    const sequence = ++loadSequence;

    setCatalogError(null);
    setLoading(true);
    writeFilterToUrl(state.filter);

    try {
        const [{ data, meta }, genres] = await Promise.all([
            mediaApi.listMediaPage(state.filter),
            state.genres.length === 0 ? mediaApi.listGenres() : Promise.resolve(state.genres),
        ]);

        if (sequence !== loadSequence) return;

        currentMeta = meta;
        setGenres(genres);
        setMedia(data);
        renderCatalogTotal(meta.total);
        renderPagination('catalog', meta);
    } catch (error) {
        if (sequence !== loadSequence) return;
        setCatalogError(error.message);

        // Daftar lama masih tampil: kembalikan nomor halaman dan tombolnya.
        if (currentMeta) {
            setFilter({ page: currentMeta.current_page });
            renderPagination('catalog', currentMeta);
        }
    } finally {
        if (sequence === loadSequence) {
            setLoading(false);
            hideDeckIfEmpty();
        }
    }
}

function changePage(step) {
    setFilter({ page: state.filter.page + step });
    scrollToCatalog();
    return loadCatalog();
}

/** Filter awal dibaca dari URL, misalnya `/?type=anime` dari navbar halaman lain. */
export function restoreCatalogFilter() {
    setFilter(readFilterFromUrl());
}

export function bindCatalogData() {
    on('media:changed', renderCatalog);
    on('media:changed', renderDeck);

    // Setiap perubahan filter memuat ulang dari API, bukan menyaring data yang sudah ada.
    on('catalog:reload', loadCatalog);
    on('catalog:page', changePage);
}
