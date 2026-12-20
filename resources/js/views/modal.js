/** Buka dan tutup <dialog>; fokus dan tombol Esc ditangani browser. */

import { el } from '../lib/dom.js';

export const DETAIL_MODAL = 'detail-modal';

export function showModal(id) {
    const modal = el(id);
    if (modal && !modal.open) modal.showModal();
}

export function hideModal(id) {
    el(id)?.close();
}

/** Penutup modal detail: tombol silang dan klik di luar kotak. */
export function bindModalDismiss() {
    const modal = el(DETAIL_MODAL);
    if (!modal) return;

    el('detail-close').addEventListener('click', () => hideModal(DETAIL_MODAL));

    // Isi dialog memenuhi seluruh kotak, jadi target berupa dialog berarti latar belakang.
    modal.addEventListener('click', (event) => {
        if (event.target === modal) hideModal(DETAIL_MODAL);
    });
}
