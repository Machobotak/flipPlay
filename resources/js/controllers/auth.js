/** Alur auth: submit login/register, logout, dan pemulihan sesi. */

import * as authApi from '../api/auth.js';
import { el, hideError, showError } from '../lib/dom.js';
import { clearSession, getToken, loadStoredUser, saveSession, saveUser } from '../lib/session.js';
import { setUser } from '../lib/store.js';
import { hideModal, openAuthModal } from '../views/modal.js';
import { showToast } from '../views/toast.js';

async function submitLogin(event) {
    event.preventDefault();
    hideError('login-error');

    try {
        const payload = await authApi.login({
            email: el('login-email').value.trim(),
            password: el('login-password').value,
        });

        saveSession(payload.token, payload.user);
        setUser(payload.user);
        el('login-form').reset();
        hideModal('login-modal');
        showToast(payload.message || 'Login berhasil.', 'success');
    } catch (error) {
        showError('login-error', error.message);
    }
}

async function submitRegister(event) {
    event.preventDefault();
    hideError('register-error');

    try {
        const payload = await authApi.register({
            name: el('reg-name').value.trim(),
            email: el('reg-email').value.trim(),
            password: el('reg-password').value,
            password_confirmation: el('reg-password-confirmation').value,
        });

        saveSession(payload.token, payload.user);
        setUser(payload.user);
        el('register-form').reset();
        hideModal('register-modal');
        showToast(payload.message || 'Registrasi berhasil.', 'success');
    } catch (error) {
        showError('register-error', error.message);
    }
}

async function logout() {
    try {
        await authApi.logout();
    } catch (error) {
        // Token sudah tidak valid; state lokal tetap dibersihkan.
    }

    clearSession();
    setUser(null);
    showToast('Logout berhasil.', 'info');
}

/** Dipanggil http.js saat endpoint terproteksi membalas 401. */
export function handleUnauthorized() {
    clearSession();
    setUser(null);
    openAuthModal('login');
}

export async function restoreSession() {
    if (!getToken()) {
        setUser(null);
        return;
    }

    setUser(loadStoredUser());

    try {
        const user = await authApi.me();
        setUser(user);
        saveUser(user);
    } catch (error) {
        clearSession();
        setUser(null);
    }
}

export function bindAuth() {
    el('login-form').addEventListener('submit', submitLogin);
    el('register-form').addEventListener('submit', submitRegister);
    el('logout-btn').addEventListener('click', logout);

}
