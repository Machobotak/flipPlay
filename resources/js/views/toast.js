/** Notifikasi ringkas di bawah layar. */

import { el } from '../lib/dom.js';

const COLORS = {
    success: 'bg-emerald-700',
    error: 'bg-red-700',
    info: 'bg-neutral-700',
};

let timer = null;

export function showToast(message, kind = 'info') {
    const toast = el('toast');
    if (!toast) return;

    toast.classList.remove(...Object.values(COLORS));
    toast.classList.add(COLORS[kind] || COLORS.info);

    // Dibuka ulang agar berada di atas dialog yang terbuka belakangan.
    toast.hidePopover();
    toast.showPopover();
    toast.textContent = message;

    clearTimeout(timer);
    timer = setTimeout(() => toast.hidePopover(), 4000);
}
