/** Tombol halaman sebelumnya/berikutnya, dipakai bersama lewat awalan id. */

import { el } from '../lib/dom.js';
import { emit } from '../lib/store.js';

/**
 * @param {string} prefix awalan id dari partials/pagination
 * @param {{current_page: number, last_page: number}} meta
 */
export function renderPagination(prefix, meta) {
    el(`${prefix}-page`).textContent = `Halaman ${meta.current_page} dari ${meta.last_page}`;
    el(`${prefix}-prev`).disabled = meta.current_page <= 1;
    el(`${prefix}-next`).disabled = meta.current_page >= meta.last_page;
    el(`${prefix}-pagination`).classList.toggle('hidden', meta.last_page <= 1);
    el(`${prefix}-pagination`).classList.toggle('flex', meta.last_page > 1);
}

export function disablePagination(prefix) {
    el(`${prefix}-prev`).disabled = true;
    el(`${prefix}-next`).disabled = true;
}

/** Mengirim event `<prefix>:page` berisi -1 atau 1. */
export function bindPagination(prefix) {
    el(`${prefix}-prev`).addEventListener('click', () => emit(`${prefix}:page`, -1));
    el(`${prefix}-next`).addEventListener('click', () => emit(`${prefix}:page`, 1));
}
