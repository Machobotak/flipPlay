/** Form Creator Studio: daftar media, isi form, dan tombol simpan/batal. */

import { TYPE_LABEL } from '../lib/config.js';
import { el, escapeHtml } from '../lib/dom.js';
import { emit } from '../lib/store.js';

export function renderStudioList(media) {
    const container = el('studio-list');

    if (media.length === 0) {
        container.innerHTML = '<p class="text-sm text-neutral-400">Belum ada media.</p>';
        return;
    }

    container.innerHTML = media.map((item) => `
        <div class="flex items-center justify-between gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2.5">
            <div class="min-w-0">
                <p class="truncate text-sm font-medium">${escapeHtml(item.title)}</p>
                <p class="truncate text-xs text-neutral-500">${TYPE_LABEL[item.type] || item.type} &middot; ${escapeHtml(item.genre)}</p>
            </div>
            <div class="flex shrink-0 gap-2">
                <button type="button" data-edit="${item.id}" class="rounded-full border border-neutral-700 px-3 py-1 text-xs transition hover:bg-neutral-800">Edit</button>
                <button type="button" data-delete="${item.id}" class="rounded-full border border-red-500/40 px-3 py-1 text-xs text-red-400 transition hover:bg-red-500/10">Hapus</button>
            </div>
        </div>
    `).join('');
}

export function clearStudioList() {
    el('studio-list').innerHTML = '';
}

export function fillStudioForm(item) {
    el('studio-title').value = item.title ?? '';
    el('studio-type').value = item.type ?? 'anime';
    el('studio-genre').value = item.genre ?? '';
    el('studio-studio').value = item.studio ?? '';
    el('studio-episodes').value = item.total_episodes ?? '';
    el('studio-synopsis').value = item.synopsis ?? '';
    el('studio-thumbnail').value = '';
    el('studio-submit').textContent = 'Simpan Perubahan';
    el('studio-cancel').classList.remove('hidden');
    el('studio-section').scrollIntoView({ behavior: 'smooth' });
    el('studio-title').focus();
}

export function resetStudioForm() {
    el('studio-form').reset();
    el('studio-submit').textContent = 'Simpan Media';
    el('studio-cancel').classList.add('hidden');
}

/** Kumpulkan isian form menjadi FormData sesuai kontrak API. */
export function readStudioForm() {
    const form = new FormData();
    form.append('title', el('studio-title').value.trim());
    form.append('type', el('studio-type').value);
    form.append('genre', el('studio-genre').value.trim());

    [['studio', 'studio-studio'], ['total_episodes', 'studio-episodes'], ['synopsis', 'studio-synopsis']].forEach(([field, id]) => {
        const value = el(id).value.trim();
        if (value !== '') form.append(field, value);
    });

    const file = el('studio-thumbnail').files[0];
    if (file) form.append('thumbnail', file);

    return form;
}

export function bindStudio() {
    // Satu listener untuk seluruh daftar, bukan satu per baris.
    el('studio-list').addEventListener('click', (event) => {
        const edit = event.target.closest('[data-edit]');
        if (edit) {
            emit('studio:edit', Number(edit.dataset.edit));
            return;
        }

        const remove = event.target.closest('[data-delete]');
        if (remove) emit('studio:delete', Number(remove.dataset.delete));
    });

    el('studio-cancel').addEventListener('click', () => emit('studio:cancel'));
    el('studio-form').addEventListener('input', () => el('studio-error').classList.add('hidden'));
}
