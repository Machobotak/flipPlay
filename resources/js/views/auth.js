/** Halaman login dan register: submit, redirect, dan tampilan galat. */

import { clearFieldErrors, el, escapeHtml, hideError, showError, showFieldErrors, withBusy } from '../lib/dom.js';
import { afterLoginUrl } from '../lib/navigation.js';
import { setFlash } from '../lib/session.js';

/**
 * @param {{form: string, error: string, submit: string, busy: string}} ids
 * @param {(form: HTMLFormElement) => Promise<object>} submitRequest
 */
export function bindAuthForm(ids, submitRequest) {
    const form = el(ids.form);
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        hideError(ids.error);
        clearFieldErrors(form);

        try {
            const payload = await withBusy(el(ids.submit), ids.busy, () => submitRequest(form));
            setFlash(payload.message || 'Berhasil masuk.');
            window.location.assign(afterLoginUrl());
        } catch (error) {
            showFormErrors(form, ids.error, error);
        }
    });
}

/** Tombol "Lihat" di dalam kolom password. */
export function bindPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((button) => {
        button.addEventListener('click', () => {
            const input = el(button.dataset.togglePassword);
            const isVisible = input.type === 'password';

            input.type = isVisible ? 'text' : 'password';
            button.textContent = isVisible ? 'Tutup' : 'Lihat';
            button.setAttribute('aria-pressed', String(isVisible));
        });
    });
}

/** @param {object[]} media hiasan di samping form; hanya tampil di layar lebar */
export function renderPosterWall(media) {
    el('poster-wall').innerHTML = media
        .filter((item) => item.thumbnail_url)
        .map((item) => `<img src="${escapeHtml(item.thumbnail_url)}" alt="" class="aspect-[2/3] w-full rounded-lg object-cover">`)
        .join('');
}

/** Pesan per field bila ada; sisa pesan validasi tampil sebagai ringkasan. */
export function showFormErrors(form, errorId, error) {
    const errors = error.errors || {};

    if (Object.keys(errors).length > 0) {
        showFieldErrors(form, errors);
        showError(errorId, 'Periksa kembali isian yang ditandai.');
        focusFirstInvalidField(form, errors);
        return;
    }

    showError(errorId, error.message);
}

function focusFirstInvalidField(form, errors) {
    const first = Object.keys(errors)[0];
    if (!first) return;

    form.querySelector(`[name="${first}"]`)?.focus();
}
