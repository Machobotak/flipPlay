/** Operasi API katalog media. */

import { PAGE_SIZE } from '../lib/config.js';
import { api } from '../lib/http.js';

export async function listMedia() {
    const payload = await api(`/media?per_page=${PAGE_SIZE}`);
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
