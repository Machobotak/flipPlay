/** Alur modal detail: muat media, lalu tambah atau hapus dari koleksi. */

import * as collectionApi from '../api/collection.js';
import * as mediaApi from '../api/media.js';
import { emit, on, state } from '../lib/store.js';
import { renderDetail, showDetailLoading } from '../views/detail.js';
import { hideModal } from '../views/modal.js';
import { showToast } from '../views/toast.js';

/** Buang respons lama bila judul lain dibuka sebelum request selesai. */
let loadSequence = 0;

function openDetail(id) {
    showDetailLoading();
    return loadDetail(id);
}

async function loadDetail(id) {
    const sequence = ++loadSequence;

    try {
        const media = await mediaApi.getMedia(id);
        if (sequence !== loadSequence) return;

        renderDetail(media, {
            onAdd: addToCollection,
            onRemove: removeFromCollection,
            onLoginRequired: () => {
                hideModal('detail-modal');
                window.location.assign('/login');
            },
        });
    } catch (error) {
        if (sequence !== loadSequence) return;
        hideModal('detail-modal');
        showToast(error.message, 'error');
    }
}

async function addToCollection(mediaId) {
    try {
        await collectionApi.addToCollection(state.user.id, mediaId);
        showToast('Media ditambahkan ke koleksi.', 'success');
        emit('collection:changed');
        await loadDetail(mediaId);
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function removeFromCollection(mediaId) {
    try {
        await collectionApi.removeFromCollection(state.user.id, mediaId);
        showToast('Media dihapus dari koleksi.', 'success');
        emit('collection:changed');
        await loadDetail(mediaId);
    } catch (error) {
        showToast(error.message, 'error');
    }
}

export function bindDetailData() {
    on('detail:open', openDetail);
}
