/**
 * Entry point FlipPlay: merangkai modul, bukan berisi logika fitur.
 *
 * lib/       utilitas tanpa UI (config, http, session, store, dom)
 * api/       kontrak endpoint per resource
 * views/     render markup ke DOM
 * controllers/ alur data yang menyambungkan api + views
 */

import { bindAuth, guardLoggedInPage, guardStudioPage, handleUnauthorized, loadPosterWall, redirectIfLoggedIn, restoreSession } from './controllers/auth.js';
import { bindCatalogData, loadCatalog, restoreCatalogFilter } from './controllers/catalog.js';
import { bindCollectionData } from './controllers/collection.js';
import { bindDetailData } from './controllers/detail.js';
import { bindStudioData } from './controllers/studio.js';
import { el } from './lib/dom.js';
import { onUnauthorized } from './lib/http.js';
import { loginUrl } from './lib/navigation.js';
import { setFlash, takeFlash } from './lib/session.js';
import { bindCatalog, setLoading } from './views/catalog.js';
import { bindCollection, setCollectionLoading } from './views/collection.js';
import { bindDeck } from './views/deck.js';
import { bindModalDismiss } from './views/modal.js';
import { bindNavbar } from './views/navbar.js';
import { bindStudio, setStudioLoading } from './views/studio.js';
import { showToast } from './views/toast.js';

function bindContactForm() {
    const form = el('contact-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const feedback = el('contact-feedback');
        feedback.textContent = 'Terima kasih, pesan Anda telah kami terima.';
        feedback.classList.remove('hidden');
        event.target.reset();
    });
}

/** Pesan sesi berakhir / akses ditolak dari halaman sebelumnya. */
function showFlash() {
    const flash = takeFlash();
    if (flash) showToast(flash, 'info');
}

/** Kerangka tampil sejak awal, sebelum sesi selesai dipulihkan. */
const SHOW_LOADING = {
    home: () => setLoading(true),
    collection: () => setCollectionLoading(true),
    studio: () => setStudioLoading(true),
};

async function init() {
    onUnauthorized(handleUnauthorized);

    const page = document.body.dataset.page || 'home';

    bindNavbar();
    bindModalDismiss();
    bindAuth();

    SHOW_LOADING[page]?.();

    const sessionExpired = await restoreSession();

    if (sessionExpired && page !== 'login' && page !== 'register') {
        setFlash('Sesi Anda telah berakhir. Silakan masuk kembali.');
        window.location.assign(loginUrl());
        return;
    }

    if (page === 'login' || page === 'register') {
        // Bila dialihkan, flash dibiarkan agar tampil di halaman tujuan.
        if (redirectIfLoggedIn()) return;

        showFlash();
        await loadPosterWall();
        return;
    }

    if (page === 'studio') {
        // Halaman dialihkan ke login bila sesi tidak ada atau role bukan creator.
        if (!guardStudioPage()) return;

        bindStudio();
        await bindStudioData();
        showFlash();
        return;
    }

    if (page === 'collection') {
        if (!guardLoggedInPage()) return;

        bindCollection();
        bindDetailData();
        await bindCollectionData();
        showFlash();
        return;
    }

    restoreCatalogFilter();
    bindCatalog();
    bindDeck();
    bindCatalogData();
    bindDetailData();
    bindContactForm();
    await loadCatalog();
    showFlash();
}

document.addEventListener('DOMContentLoaded', init);
