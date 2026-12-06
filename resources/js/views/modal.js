/** Kontrol modal login, register, dan detail: buka, tutup, dan pemicunya. */

import { el } from '../lib/dom.js';

export const MODALS = ['login-modal', 'register-modal', 'detail-modal'];

export function showModal(id) {
    const modal = el(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

export function hideModal(id) {
    const modal = el(id);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

export function hideAllModals() {
    MODALS.forEach(hideModal);
}

export function openAuthModal(name) {
    hideAllModals();
    showModal(name === 'register' ? 'register-modal' : 'login-modal');
}

/** Semua pemicu dan penutup modal didaftarkan di sini. */
export function bindModalDismiss() {
    el('open-login').addEventListener('click', () => openAuthModal('login'));
    el('open-register').addEventListener('click', () => openAuthModal('register'));

    document.querySelectorAll('[data-open]').forEach((button) => {
        button.addEventListener('click', () => openAuthModal(button.dataset.open));
    });

    el('detail-close').addEventListener('click', () => hideModal('detail-modal'));

    document.querySelectorAll('[data-close-modal]').forEach((button) => {
        button.addEventListener('click', hideAllModals);
    });

    MODALS.forEach((id) => {
        const modal = el(id);
        modal.addEventListener('click', (event) => {
            if (event.target === modal) hideModal(id);
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') hideAllModals();
    });
}
