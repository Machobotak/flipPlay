/** Notifikasi ringkas di bawah layar. */

import { el } from '../lib/dom.js';

const COLORS = {
    success: 'bg-emerald-600 text-white',
    error: 'bg-red-600 text-white',
    info: 'bg-neutral-800 text-white',
};

let timer = null;

export function showToast(message, kind = 'info') {
    const toast = el('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = 'fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-medium shadow-lg';
    toast.className += ' ' + (COLORS[kind] || COLORS.info);
    toast.classList.remove('hidden');

    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.add('hidden'), 3000);
}
