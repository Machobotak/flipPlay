/** Operasi API koleksi milik user yang sedang login. */

import { api } from '../lib/http.js';

export function addToCollection(userId, mediaId) {
    return api(`/users/${userId}/collection`, { method: 'POST', json: { media_id: mediaId } });
}

export function removeFromCollection(userId, mediaId) {
    return api(`/users/${userId}/collection/${mediaId}`, { method: 'DELETE' });
}
