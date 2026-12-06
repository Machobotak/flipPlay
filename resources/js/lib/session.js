/** Persistensi sesi JWT di localStorage. Tidak menyentuh state aplikasi. */

import { TOKEN_KEY, USER_KEY } from './config.js';

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    saveUser(user);
}

export function loadStoredUser() {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch (error) {
        return null;
    }
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}
