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
    return '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-neutral-500" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.375 4.5h17.25c.621 0 1.125.504 1.125 1.125v12.75c0 .621-.504 1.125-1.125 1.125H3.375A1.125 1.125 0 0 1 2.25 18.375V5.625c0-.621.504-1.125 1.125-1.125Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 15.75h19.5M9.75 2.25v3M14.25 2.25v3M9.75 18.75v3M14.25 18.75v3" /></svg>';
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

/** Bersihkan semua pesan galat per field di dalam `scope`. */
export function clearFieldErrors(scope) {
    scope.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
    scope.querySelectorAll('[data-field-error]').forEach((node) => {
        node.textContent = '';
        node.classList.add('hidden');
    });
}

/**
 * Tampilkan galat validasi Laravel per field.
 *
 * @param {Element} scope form yang memuat elemen [data-field-error]
 * @param {Record<string, string[]>} errors
 */
export function showFieldErrors(scope, errors = {}) {
    Object.entries(errors || {}).forEach(([field, messages]) => {
        const node = scope.querySelector(`[data-field-error="${field}"]`);
        if (!node) return;
        node.textContent = Array.isArray(messages) ? messages[0] : messages;
        node.classList.remove('hidden');
        scope.querySelector(`[name="${field}"]`)?.setAttribute('aria-invalid', 'true');
    });
}

/** Nonaktifkan tombol selama request berjalan, lalu kembalikan label aslinya. */
export async function withBusy(button, busyLabel, task) {
    if (!button) return task();

    const label = button.textContent;
    button.disabled = true;
    button.textContent = busyLabel;

    try {
        return await task();
    } finally {
        button.disabled = false;

        // Aksi bisa sudah memasang label baru (mis. mode edit berakhir).
        if (button.textContent === busyLabel) button.textContent = label;
    }
}
