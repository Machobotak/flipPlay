/** Pembungkus fetch ke API FlipPlay: header Bearer, JSON, dan penanganan 401. */

import { API_BASE } from './config.js';
import { getToken } from './session.js';

let unauthorizedHandler = null;

/** Didaftarkan sekali dari app.js agar modul ini tidak bergantung pada UI. */
export function onUnauthorized(handler) {
    unauthorizedHandler = handler;
}

export async function api(path, { method = 'GET', json = null, form = null, silent = false } = {}) {
    const headers = { Accept: 'application/json' };
    const token = getToken();

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const options = { method, headers };

    if (json !== null) {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(json);
    } else if (form !== null) {
        options.body = form;
    }

    const response = await fetch(`${API_BASE}${path}`, options);
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
        if (response.status === 401 && token && !silent && unauthorizedHandler) {
            unauthorizedHandler();
        }
        throw new Error((payload && payload.message) || 'Terjadi kesalahan.');
    }

    return payload;
}
