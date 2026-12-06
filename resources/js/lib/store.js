/** State bersama + event bus minimal. */

export const state = {
    media: [],
    user: null,
    editingId: null,
    filter: { search: '', type: null, genre: null },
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

export function setFilter(patch) {
    state.filter = { ...state.filter, ...patch };
}

export function isCreator() {
    return state.user !== null && state.user.role === 'creator';
}
