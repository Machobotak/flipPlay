/** Alur halaman creator: muat per halaman, cari, simpan, edit, dan hapus media. */

import * as mediaApi from '../api/media.js';
import { STUDIO_PAGE_SIZE } from '../lib/config.js';
import { clearFieldErrors, el, hideError, showError, withBusy } from '../lib/dom.js';
import { on, setMedia, state } from '../lib/store.js';
import { showFormErrors } from '../views/auth.js';
import { confirmDialog } from '../views/confirm.js';
import {
    closeStudioForm,
    openStudioForm,
    readStudioForm,
    renderCreatorProfile,
    renderGenreOptions,
    renderStudioList,
    renderStudioPagination,
    setStudioLoading,
} from '../views/studio.js';
import { showToast } from '../views/toast.js';

const query = { search: '', type: null, page: 1 };

/** Meta paginasi terakhir yang berhasil dimuat. */
let currentMeta = null;

/** Buang respons lama bila filter atau halaman berubah sebelum request selesai. */
let loadSequence = 0;

export async function loadStudio() {
    const sequence = ++loadSequence;

    setStudioLoading(true);
    hideError('studio-list-error');

    try {
        const { data, meta } = await mediaApi.listMediaPage({ ...query, perPage: STUDIO_PAGE_SIZE });
        if (sequence !== loadSequence) return;

        // Halaman terakhir bisa hilang setelah item terakhirnya dihapus.
        if (meta.current_page > meta.last_page) {
            query.page = meta.last_page;
            await loadStudio();
            return;
        }

        currentMeta = meta;
        setMedia(data);
        renderStudioPagination(meta);
    } catch (error) {
        if (sequence !== loadSequence) return;
        showError('studio-list-error', error.message);

        // Daftar lama masih tampil: kembalikan nomor halaman dan tombolnya.
        if (currentMeta) {
            query.page = currentMeta.current_page;
            renderStudioPagination(currentMeta);
        }
    } finally {
        if (sequence === loadSequence) setStudioLoading(false);
    }
}

/** Saran genre hanya pelengkap: bila gagal dimuat, genre tetap bisa diketik. */
async function loadGenreOptions() {
    try {
        renderGenreOptions(await mediaApi.listGenres());
    } catch (error) {
        renderGenreOptions([]);
    }
}

function applyFilter(patch) {
    Object.assign(query, patch, { page: 1 });
    return loadStudio();
}

function changePage(step) {
    query.page += step;
    return loadStudio();
}

function openForm(item = null) {
    state.editingId = item?.id ?? null;
    hideError('studio-error');
    clearFieldErrors(el('studio-form'));
    openStudioForm(item);
}

function startEdit(id) {
    const item = state.media.find((media) => media.id === id);
    if (item) openForm(item);
}

function closeForm() {
    state.editingId = null;
    closeStudioForm();
}

/** Media baru ada di urutan teratas: hapus filter agar langsung terlihat. */
function showNewest() {
    el('studio-search').value = '';
    el('studio-filter-type').value = '';
    return applyFilter({ search: '', type: null });
}

async function submitStudio(event) {
    event.preventDefault();

    const form = el('studio-form');
    const editingId = state.editingId;
    const isEdit = editingId !== null;

    hideError('studio-error');
    clearFieldErrors(form);

    try {
        await withBusy(el('studio-submit'), 'Menyimpan...', () => (isEdit
            ? mediaApi.updateMedia(editingId, readStudioForm())
            : mediaApi.createMedia(readStudioForm())));
    } catch (error) {
        showFormErrors(form, 'studio-error', error);
        return;
    }

    closeForm();
    showToast(isEdit ? 'Media berhasil diperbarui.' : 'Media berhasil dibuat.', 'success');
    await Promise.all([isEdit ? loadStudio() : showNewest(), loadGenreOptions()]);
}

async function deleteMedia({ id, button }) {
    const title = state.media.find((media) => media.id === id)?.title ?? 'media ini';
    const isConfirmed = await confirmDialog({
        title: 'Hapus media?',
        message: `"${title}" akan dihapus permanen beserta covernya.`,
        confirmLabel: 'Hapus',
    });
    if (!isConfirmed) return;

    try {
        await withBusy(button, 'Menghapus...', () => mediaApi.deleteMedia(id));
    } catch (error) {
        showToast(error.message, 'error');
        return;
    }

    showToast('Media berhasil dihapus.', 'success');
    await loadStudio();
}

export function bindStudioData() {
    renderCreatorProfile(state.user);

    el('studio-form').addEventListener('submit', submitStudio);

    on('media:changed', renderStudioList);
    on('studio:create', () => openForm());
    on('studio:edit', startEdit);
    on('studio:delete', deleteMedia);
    on('studio:cancel', closeForm);
    on('studio:filter', applyFilter);
    on('studio:page', changePage);

    return Promise.all([loadStudio(), loadGenreOptions()]);
}
