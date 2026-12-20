/** Operasi API auth: login, register, logout, dan profil sesi. */

import { api } from '../lib/http.js';

/** 401 di sini berarti kredensial salah, bukan sesi berakhir: jangan alihkan halaman. */
export function login(credentials) {
    return api('/auth/login', { method: 'POST', json: credentials, silent: true });
}

export function register(data) {
    return api('/auth/register', { method: 'POST', json: data, silent: true });
}

export function logout() {
    return api('/auth/logout', { method: 'POST', silent: true });
}

/** Diam-diam: 401 tidak boleh memaksa modal saat memulihkan sesi. */
export async function me() {
    const payload = await api('/auth/me', { silent: true });
    return payload.data;
}
