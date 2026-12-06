/** Alur Creator Studio: simpan, edit, dan hapus media. */

import * as mediaApi from '../api/media.js';
import { el, hideError, showError } from '../lib/dom.js';
import { isCreator, on, state, setMedia } from '../lib/store.js';
import { clearStudioList, fillStudioForm, readStudioForm, renderStudioList, resetStudioForm } from '../views/studio.js';
import { showToast } from '../views/toast.js';

function syncStudio() {
    el('studio-section').classList.toggle('hidden', !isCreator());

    if (isCreator()) {
        renderStudioList(state.media);
    } else {
        clearStudioList();
    }
}

function cancelEdit() {
    state.editingId = null;
    resetStudioForm();
    hideError('studio-error');
}

function startEdit(id) {
    const item = state.media.find((media) => media.id === id);
    if (!item) return;

    state.editingId = id;
    hideError('studio-error');
    fillStudioForm(item);
}

async function submitStudio(event) {
    event.preventDefault();
    hideError('studio-error');

    const isEdit = state.editingId !== null;
    const form = readStudioForm();

    try {
        const media = isEdit
            ? await mediaApi.updateMedia(state.editingId, form)
            : await mediaApi.createMedia(form);

        if (isEdit) {
            setMedia(state.media.map((item) => (item.id === media.id ? { ...item, ...media } : item)));
            showToast('Media berhasil diperbarui.', 'success');
        } else {
            setMedia([media, ...state.media]);
            showToast('Media berhasil dibuat.', 'success');
        }

        state.editingId = null;
        resetStudioForm();
    } catch (error) {
        const message = error.message || 'Gagal menyimpan media.';
        showError('studio-error', message);
        showToast(message, 'error');
    }
}

async function deleteMedia(id) {
    if (!window.confirm('Hapus media ini?')) return;

    try {
        await mediaApi.deleteMedia(id);
        setMedia(state.media.filter((item) => item.id !== id));
        if (state.editingId === id) cancelEdit();
        showToast('Media berhasil dihapus.', 'success');
    } catch (error) {
        showToast(error.message, 'error');
    }
}

export function bindStudioData() {
    el('studio-form').addEventListener('submit', submitStudio);

    on('user:changed', syncStudio);
    on('media:changed', syncStudio);
    on('studio:edit', startEdit);
    on('studio:delete', deleteMedia);
    on('studio:cancel', cancelEdit);
}
