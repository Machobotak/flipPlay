/** Bagian navbar: identitas user, tautan studio, dan menu mobile. */

import { el } from '../lib/dom.js';
import { isCreator, on, state } from '../lib/store.js';

export function renderAuth() {
    const guest = el('auth-guest');
    const info = el('user-info');
    const user = state.user;

    if (user) {
        guest.classList.add('hidden');
        guest.classList.remove('flex');
        info.classList.remove('hidden');
        info.classList.add('flex');
        el('user-name').textContent = user.name;
        el('user-role').textContent = user.role;
        el('user-initial').textContent = user.name.charAt(0);
    } else {
        toggleProfileMenu(false);
        info.classList.add('hidden');
        info.classList.remove('flex');
        guest.classList.remove('hidden');
        guest.classList.add('flex');
    }

    el('profile-studio').classList.toggle('hidden', !isCreator());
    el('profile-studio').classList.toggle('flex', isCreator());

    ['nav-studio', 'nav-studio-mobile'].forEach((id) => {
        const node = el(id);
        if (!node) return;
        node.classList.toggle('hidden', !isCreator());
    });
}

function toggleProfileMenu(isOpen) {
    el('profile-menu').classList.toggle('hidden', !isOpen);
    el('user-profile').setAttribute('aria-expanded', String(isOpen));
}

function bindProfileMenu() {
    el('user-profile').addEventListener('click', () => {
        toggleProfileMenu(el('profile-menu').classList.contains('hidden'));
    });

    document.addEventListener('click', (event) => {
        if (!el('profile-area').contains(event.target)) toggleProfileMenu(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') toggleProfileMenu(false);
    });
}

function toggleMobileMenu(isOpen) {
    el('mobile-menu').classList.toggle('hidden', !isOpen);
    el('menu-btn').setAttribute('aria-expanded', String(isOpen));
}

function bindMobileMenu() {
    el('menu-btn').addEventListener('click', () => {
        toggleMobileMenu(el('mobile-menu').classList.contains('hidden'));
    });

    // Tertutup setelah memilih tautan, klik di luar, atau Esc.
    document.addEventListener('click', (event) => {
        if (!el('menu-btn').contains(event.target)) toggleMobileMenu(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') toggleMobileMenu(false);
    });
}

export function bindNavbar() {
    bindMobileMenu();
    bindProfileMenu();

    on('user:changed', renderAuth);
    renderAuth();

    // Halaman login/register sudah punya form sendiri: tautan auth di navbar mubazir.
    if (document.body.dataset.page === 'login' || document.body.dataset.page === 'register') {
        el('auth-guest')?.classList.add('hidden');
    }
}
