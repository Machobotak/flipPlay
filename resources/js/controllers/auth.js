/** Alur auth: submit login/register, logout, pemulihan sesi, dan penjaga halaman. */

import * as authApi from '../api/auth.js';
import { listMedia } from '../api/media.js';
import { ROUTES } from '../lib/config.js';
import { el } from '../lib/dom.js';
import { afterLoginUrl, isProtectedPage, loginUrl, wantsStudio } from '../lib/navigation.js';
import { clearSession, getToken, loadStoredUser, saveSession, saveUser, setFlash } from '../lib/session.js';
import { isCreator, setUser, state } from '../lib/store.js';
import { bindAuthForm, bindPasswordToggles, renderPosterWall } from '../views/auth.js';
import { showToast } from '../views/toast.js';

const SESSION_ENDED = 'Sesi Anda telah berakhir. Silakan masuk kembali.';
const STUDIO_FORBIDDEN = 'Halaman Creator Studio hanya untuk akun creator.';

function credentialsOf(form) {
    return {
        email: form.querySelector('[name="email"]').value.trim(),
        password: form.querySelector('[name="password"]').value,
    };
}

function registrationOf(form) {
    return {
        ...credentialsOf(form),
        name: form.querySelector('[name="name"]').value.trim(),
        password_confirmation: form.querySelector('[name="password_confirmation"]').value,
    };
}

async function submitLogin(form) {
    const payload = await authApi.login(credentialsOf(form));
    saveSession(payload.token, payload.user);
    setUser(payload.user);
    return payload;
}

async function submitRegister(form) {
    const payload = await authApi.register(registrationOf(form));
    saveSession(payload.token, payload.user);
    setUser(payload.user);
    return payload;
}

async function logout() {
    try {
        await authApi.logout();
    } catch (error) {
        // Token sudah tidak valid; state lokal tetap dibersihkan.
    }

    clearSession();
    setUser(null);

    // Halaman terproteksi ditinggalkan: pesan dibawa lewat flash agar tidak hilang.
    if (isProtectedPage()) {
        setFlash('Anda sudah keluar.');
        window.location.assign(ROUTES.home);
        return;
    }

    showToast('Anda sudah keluar.', 'info');
}

/** Dipanggil http.js saat endpoint terproteksi membalas 401. */
export function handleUnauthorized() {
    clearSession();
    setUser(null);

    if (window.location.pathname === ROUTES.login || window.location.pathname === ROUTES.register) {
        return;
    }

    setFlash(SESSION_ENDED);
    window.location.assign(loginUrl());
}

/**
 * Halaman auth tidak perlu ditampilkan lagi bila sesi masih aktif, kecuali
 * pengguna non-creator yang ditolak studio: ia tetap di login untuk ganti akun.
 *
 * @returns {boolean} true bila halaman sedang dialihkan
 */
export function redirectIfLoggedIn() {
    if (!state.user) return false;

    if (wantsStudio() && !isCreator()) return false;

    window.location.assign(afterLoginUrl());
    return true;
}

/**
 * Pulihkan sesi dari token tersimpan.
 *
 * @returns {Promise<boolean>} true bila token tersimpan ternyata sudah tidak valid
 */
export async function restoreSession() {
    if (!getToken()) {
        setUser(null);
        return false;
    }

    setUser(loadStoredUser());

    try {
        const user = await authApi.me();
        setUser(user);
        saveUser(user);
        return false;
    } catch (error) {
        clearSession();
        setUser(null);
        return error.status === 401;
    }
}

/**
 * Route guard halaman yang butuh login: tanpa sesi → halaman login.
 *
 * @returns {boolean} true bila halaman boleh dirender
 */
export function guardLoggedInPage() {
    if (getToken() && state.user) return true;

    setFlash(SESSION_ENDED);
    window.location.assign(loginUrl());
    return false;
}

/**
 * Route guard Creator Studio: tanpa sesi atau role bukan creator → halaman login.
 *
 * @returns {boolean} true bila halaman boleh dirender
 */
export function guardStudioPage() {
    if (!guardLoggedInPage()) return false;

    if (!isCreator()) {
        setFlash(STUDIO_FORBIDDEN);
        window.location.assign(loginUrl());
        return false;
    }

    return true;
}

/** Poster hiasan hanya dimuat bila panelnya terlihat; kegagalan diabaikan. */
export async function loadPosterWall() {
    if (!window.matchMedia('(min-width: 64rem)').matches) return;

    try {
        renderPosterWall(await listMedia());
    } catch (error) {
        renderPosterWall([]);
    }
}

export function bindAuth() {
    bindPasswordToggles();

    bindAuthForm(
        { form: 'login-form', error: 'auth-error', submit: 'login-submit', busy: 'Memproses...' },
        submitLogin,
    );

    bindAuthForm(
        { form: 'register-form', error: 'auth-error', submit: 'register-submit', busy: 'Memproses...' },
        submitRegister,
    );

    el('logout-btn')?.addEventListener('click', logout);
}
