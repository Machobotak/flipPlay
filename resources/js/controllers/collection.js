/** Alur halaman koleksi milik user yang sedang login. */

import * as collectionApi from '../api/collection.js';
import { hideError, showError, withBusy } from '../lib/dom.js';
import { on, state } from '../lib/store.js';
import { renderCollection, setCollectionLoading } from '../views/collection.js';
import { renderPagination } from '../views/pagination.js';
import { showToast } from '../views/toast.js';

let page = 1;

/** Meta paginasi terakhir yang berhasil dimuat. */
let currentMeta = null;

/** Buang respons lama bila halaman berubah sebelum request selesai. */
let loadSequence = 0;

async function loadCollection() {
    const sequence = ++loadSequence;

    setCollectionLoading(true);
    hideError('collection-error');

    try {
        const { data, meta } = await collectionApi.listCollection(state.user.id, page);
        if (sequence !== loadSequence) return;

        // Halaman terakhir bisa hilang setelah item terakhirnya dihapus.
        if (meta.current_page > meta.last_page) {
            page = meta.last_page;
            await loadCollection();
            return;
        }

        currentMeta = meta;
        renderCollection(data, meta);
    } catch (error) {
        if (sequence !== loadSequence) return;
        showError('collection-error', error.message);

        // Daftar lama masih tampil: kembalikan nomor halaman dan tombolnya.
        if (currentMeta) {
            page = currentMeta.current_page;
            renderPagination('collection', currentMeta);
        }
    } finally {
        if (sequence === loadSequence) setCollectionLoading(false);
    }
}

async function removeMedia({ id, button }) {
    try {
        await withBusy(button, 'Menghapus...', () => collectionApi.removeFromCollection(state.user.id, id));
    } catch (error) {
        showToast(error.message, 'error');
        return;
    }

    showToast('Media dihapus dari koleksi.', 'success');
    await loadCollection();
}

export function bindCollectionData() {
    on('collection:remove', removeMedia);
    on('collection:changed', loadCollection);
    on('collection:page', (step) => {
        page += step;
        return loadCollection();
    });

    return loadCollection();
}
