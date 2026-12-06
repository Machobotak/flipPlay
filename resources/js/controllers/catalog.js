/** Alur data katalog: muat media, buka detail, dan ubah koleksi. */

import * as collectionApi from '../api/collection.js';
import * as mediaApi from '../api/media.js';
import { el, showError } from '../lib/dom.js';
import { on, setMedia, state } from '../lib/store.js';
import { setLoading } from '../views/catalog.js';
import { renderDetail } from '../views/detail.js';
import { hideModal, openAuthModal } from '../views/modal.js';
import { showToast } from '../views/toast.js';

async function loadMedia() {
    setLoading(true);
    el('error-message').classList.add('hidden');

    try {
        setMedia(await mediaApi.listMedia());
    } catch (error) {
        showError('error-message', error.message);
    } finally {
        setLoading(false);
    }
}

async function openDetail(id) {
    try {
        const media = await mediaApi.getMedia(id);

        renderDetail(media, {
            onAdd: addToCollection,
            onRemove: removeFromCollection,
            onLoginRequired: () => {
                hideModal('detail-modal');
                openAuthModal('login');
            },
        });
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function addToCollection(mediaId) {
    try {
        await collectionApi.addToCollection(state.user.id, mediaId);
        showToast('Media ditambahkan ke koleksi.', 'success');
        await openDetail(mediaId);
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function removeFromCollection(mediaId) {
    try {
        await collectionApi.removeFromCollection(state.user.id, mediaId);
        showToast('Media dihapus dari koleksi.', 'success');
        await openDetail(mediaId);
    } catch (error) {
        showToast(error.message, 'error');
    }
}

export function bindCatalogData() {
    on('detail:open', openDetail);

    return loadMedia();
}
