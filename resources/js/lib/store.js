/** State bersama + event bus minimal. */

export const state = {
    media: [],
    genres: [],
    user: null,
    editingId: null,
    filter: { search: '', type: null, genre: null, page: 1 },
};

const listeners = new Map();

export function on(event, handler) {
    if (!listeners.has(event)) listeners.set(event, []);
    listeners.get(event).push(handler);
}

export function emit(event, payload) {
    (listeners.get(event) || []).forEach((handler) => handler(payload));
}

export function setUser(user) {
    state.user = user;
    emit('user:changed', user);
}

export function setMedia(media) {
    state.media = media;
    emit('media:changed', media);
}

export function setGenres(genres) {
    state.genres = genres;
    emit('genres:changed', genres);
}

/** Mengubah filter selalu kembali ke halaman pertama, kecuali `page` ikut diberikan. */
export function setFilter(patch) {
    state.filter = { ...state.filter, page: 1, ...patch };
}

export function hasActiveFilter() {
    const { search, type, genre } = state.filter;
    return Boolean(search || type || genre);
}

export function isCreator() {
    return state.user !== null && state.user.role === 'creator';
}
