/** Persistensi sesi JWT di localStorage dan pesan sekali-tampil. Tidak menyentuh state aplikasi. */

import { FLASH_KEY, TOKEN_KEY, USER_KEY } from './config.js';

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

/** Simpan pesan yang harus tampil sekali di halaman berikutnya. */
export function setFlash(message) {
    sessionStorage.setItem(FLASH_KEY, message);
}

export function takeFlash() {
    const message = sessionStorage.getItem(FLASH_KEY);
    sessionStorage.removeItem(FLASH_KEY);
    return message;
}
