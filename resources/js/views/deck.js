/** Kartu poster di hero yang dibalik untuk menampilkan judul lain dari katalog. */

import { TYPE_LABEL } from '../lib/config.js';
import { el } from '../lib/dom.js';
import { emit } from '../lib/store.js';

/** Sama dengan durasi transisi .flip-inner di app.css. */
const FLIP_MS = 600;

let items = [];
let index = 0;

/** Jumlah balikan; ganjil berarti sisi belakang yang terlihat. */
let flips = 0;

function renderInfo(item) {
    el('deck-title').textContent = item.title;
    el('deck-meta').textContent = [TYPE_LABEL[item.type] || item.type, item.genre].join(' · ');
    el('deck-synopsis').textContent = item.synopsis ?? '';
    el('deck-ambient').src = item.thumbnail_url;
    el('deck-ambient').classList.remove('hidden');
}

function face(position) {
    return document.querySelectorAll('#deck-card [data-face]')[position % 2];
}

/** Siapkan poster berikutnya di sisi yang sedang tersembunyi. */
function preloadNext() {
    face(flips + 1).src = items[(index + 1) % items.length].thumbnail_url;
}

/** Dipanggil setiap media dimuat; hanya data pertama yang dipakai. */
export function renderDeck(media) {
    if (items.length > 0) return;

    items = media.filter((item) => item.thumbnail_url);
    if (items.length === 0) return;

    face(0).src = items[0].thumbnail_url;
    renderInfo(items[0]);
    el('deck-actions').classList.remove('invisible');
    el('deck-next').classList.toggle('hidden', items.length < 2);
    preloadNext();
}

export function hideDeckIfEmpty() {
    el('deck').classList.toggle('hidden', items.length === 0);
}

export function bindDeck() {
    let isFlipping = false;

    el('deck-next').addEventListener('click', () => {
        if (isFlipping) return;

        isFlipping = true;
        index = (index + 1) % items.length;
        flips += 1;
        el('deck-card').style.transform = `rotateY(${flips * 180}deg)`;
        renderInfo(items[index]);

        setTimeout(() => {
            preloadNext();
            isFlipping = false;
        }, FLIP_MS);
    });

    el('deck-detail').addEventListener('click', () => emit('detail:open', items[index].id));
}
