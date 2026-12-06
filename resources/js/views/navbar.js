/** Bagian navbar: identitas user, tombol studio, dan menu mobile. */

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
    } else {
        info.classList.add('hidden');
        info.classList.remove('flex');
        guest.classList.remove('hidden');
        guest.classList.add('flex');
    }

    ['nav-studio', 'nav-studio-mobile'].forEach((id) => {
        const node = el(id);
        if (!node) return;
        node.classList.toggle('hidden', !isCreator());
    });
}

export function bindNavbar() {
    el('menu-btn').addEventListener('click', () => {
        const menu = el('mobile-menu');
        const isOpen = !menu.classList.contains('hidden');
        menu.classList.toggle('hidden', isOpen);
        el('menu-btn').setAttribute('aria-expanded', String(!isOpen));
    });

    el('cta-watch').addEventListener('click', () => el('media').scrollIntoView({ behavior: 'smooth' }));

    on('user:changed', renderAuth);
}
