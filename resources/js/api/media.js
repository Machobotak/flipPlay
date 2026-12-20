/** Operasi API katalog media. */

import { PAGE_SIZE } from '../lib/config.js';
import { api } from '../lib/http.js';

/**
 * Satu halaman media dengan filter server-side, lengkap dengan meta paginasi.
 *
 * @param {{search?: string, type?: string|null, genre?: string|null, page?: number, perPage?: number}} filter
 * @returns {Promise<{data: object[], meta: {current_page: number, last_page: number, total: number}}>}
 */
export function listMediaPage({ search = '', type = null, genre = null, page = 1, perPage = PAGE_SIZE } = {}) {
    const params = new URLSearchParams({ per_page: perPage, page });

    if (search) params.set('search', search);
    if (type) params.set('type', type);
    if (genre) params.set('genre', genre);

    return api(`/media?${params.toString()}`);
}

export async function listMedia(filter) {
    const payload = await listMediaPage(filter);
    return payload.data;
}

export async function listGenres() {
    const payload = await api('/media/genres');
    return payload.data;
}

export async function getMedia(id) {
    const payload = await api(`/media/${id}`);
    return payload.data;
}

export async function createMedia(form) {
    const payload = await api('/media', { method: 'POST', form });
    return payload.data;
}

/**
 * Pembaruan memakai multipart karena thumbnail bisa ikut berubah.
 * PHP hanya mengisi $_FILES pada POST, jadi method asli dikirim lewat _method.
 */
export async function updateMedia(id, form) {
    form.append('_method', 'PUT');
    const payload = await api(`/media/${id}`, { method: 'POST', form });
    return payload.data;
}

export function deleteMedia(id) {
    return api(`/media/${id}`, { method: 'DELETE' });
}
