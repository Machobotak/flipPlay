/** Dialog konfirmasi bergaya aplikasi, pengganti window.confirm. */

import { el } from '../lib/dom.js';

/**
 * @param {{title: string, message: string, confirmLabel: string}} options
 * @returns {Promise<boolean>} false bila dibatalkan, termasuk lewat Esc atau klik di luar dialog
 */
export function confirmDialog({ title, message, confirmLabel }) {
    const dialog = el('confirm-dialog');

    el('confirm-title').textContent = title;
    el('confirm-message').textContent = message;
    el('confirm-accept').textContent = confirmLabel;

    dialog.returnValue = '';
    dialog.onclick = (event) => {
        if (event.target !== dialog) return;

        // Padding juga bagian dari dialog: tutup hanya bila klik di luar kotaknya.
        const box = dialog.getBoundingClientRect();
        const isInside = event.clientX >= box.left && event.clientX <= box.right
            && event.clientY >= box.top && event.clientY <= box.bottom;
        if (!isInside) dialog.close();
    };
    dialog.showModal();

    return new Promise((resolve) => {
        dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
    });
}
