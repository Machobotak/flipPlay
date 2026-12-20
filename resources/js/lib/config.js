/** Nilai konstan bersama: endpoint API, rute halaman, kunci penyimpanan, dan label jenis media. */

export const API_BASE = import.meta.env.VITE_API_BASE || '/api';
export const TOKEN_KEY = 'flipplay_token';
export const USER_KEY = 'flipplay_user';
export const FLASH_KEY = 'flipplay_flash';
export const PAGE_SIZE = 20;
export const STUDIO_PAGE_SIZE = 10;

export const ROUTES = {
    home: '/',
    login: '/login',
    register: '/register',
    collection: '/collection',
    studio: '/studio',
};

export const TYPE_LABEL = {
    anime: 'Anime',
    movie: 'Movie',
    series: 'Series',
};
