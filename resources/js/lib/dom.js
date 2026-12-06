/** Helper DOM kecil yang dipakai semua modul. */

export const el = (id) => document.getElementById(id);

export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

export function placeholderIcon() {
    return '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.375 4.5h17.25c.621 0 1.125.504 1.125 1.125v12.75c0 .621-.504 1.125-1.125 1.125H3.375A1.125 1.125 0 0 1 2.25 18.375V5.625c0-.621.504-1.125 1.125-1.125Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 15.75h19.5M9.75 2.25v3M14.25 2.25v3M9.75 18.75v3M14.25 18.75v3" /></svg>';
}

/** Tampilkan pesan galat pada elemen yang sudah ada di markup. */
export function showError(id, message) {
    const node = el(id);
    if (!node) return;
    node.textContent = message;
    node.classList.remove('hidden');
}

export function hideError(id) {
    const node = el(id);
    if (node) node.classList.add('hidden');
}
