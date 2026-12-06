/**
 * Entry point FlipPlay: merangkai modul, bukan berisi logika fitur.
 *
 * lib/       utilitas tanpa UI (config, http, session, store, dom)
 * api/       kontrak endpoint per resource
 * views/     render markup ke DOM
 * controllers/ alur data yang menyambungkan api + views
 */

import { bindAuth, handleUnauthorized, restoreSession } from './controllers/auth.js';
import { bindCatalogData } from './controllers/catalog.js';
import { bindStudioData } from './controllers/studio.js';
import { el } from './lib/dom.js';
import { onUnauthorized } from './lib/http.js';
import { bindCatalog } from './views/catalog.js';
import { bindModalDismiss } from './views/modal.js';
import { bindNavbar } from './views/navbar.js';
import { bindStudio } from './views/studio.js';

function bindContactForm() {
    el('contact-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const feedback = el('contact-feedback');
        feedback.textContent = 'Terima kasih, pesan Anda telah kami terima.';
        feedback.classList.remove('hidden');
        event.target.reset();
    });
}

async function init() {
    onUnauthorized(handleUnauthorized);

    bindNavbar();
    bindCatalog();
    bindCatalogData();
    bindStudio();
    bindStudioData();
    bindAuth();
    bindModalDismiss();
    bindContactForm();

    await restoreSession();
}

document.addEventListener('DOMContentLoaded', init);
