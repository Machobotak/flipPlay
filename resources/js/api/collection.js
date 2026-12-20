/** Operasi API koleksi milik user yang sedang login. */

import { api } from '../lib/http.js';

/** @returns {Promise<{data: object[], meta: {current_page: number, last_page: number, total: number}}>} */
export function listCollection(userId, page = 1) {
    return api(`/users/${userId}/collection?page=${page}`);
}

export function addToCollection(userId, mediaId) {
    return api(`/users/${userId}/collection`, { method: 'POST', json: { media_id: mediaId } });
}

export function removeFromCollection(userId, mediaId) {
    return api(`/users/${userId}/collection/${mediaId}`, { method: 'DELETE' });
}
