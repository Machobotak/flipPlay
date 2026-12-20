/** Pembungkus fetch ke API FlipPlay: header Bearer, JSON, dan penanganan 401/403. */

import { API_BASE } from './config.js';
import { getToken } from './session.js';

let unauthorizedHandler = null;

/** Galat HTTP yang membawa status dan error validasi per field. */
export class ApiError extends Error {
    constructor(message, status, errors = {}) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.errors = errors;
    }
}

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

    const response = await fetch(`${API_BASE}${path}`, options).catch(() => {
        throw new ApiError('Tidak bisa terhubung ke server. Periksa koneksi Anda, lalu coba lagi.', 0);
    });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
        if (response.status === 401 && !silent) {
            unauthorizedHandler?.();
        }

        throw new ApiError(
            (payload && payload.message) || 'Terjadi kesalahan.',
            response.status,
            (payload && payload.errors) || {},
        );
    }

    return payload;
}
