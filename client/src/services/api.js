import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 10000 });

function getOwnerKey() {
  const storageKey = 'wishora-owner-key';
  let key = localStorage.getItem(storageKey);
  if (!key) {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    key = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(storageKey, key);
  }
  return key;
}

api.interceptors.request.use((config) => {
  config.headers.set('x-owner-key', getOwnerKey());
  return config;
});

export const cardsApi = {
  list: (params = {}) => api.get('/cards', { params }).then((response) => response.data),
  get: (id) => api.get(`/cards/${id}`).then((response) => response.data),
  getPublic: (id) => api.get(`/cards/public/${id}`).then((response) => response.data),
  save: (card) => api.post('/cards', card).then((response) => response.data),
  update: (id, card) => api.put(`/cards/${id}`, card).then((response) => response.data),
  remove: (id) => api.delete(`/cards/${id}`)
};

export function getErrorMessage(error) {
  return error.response?.data?.message || 'We could not reach Wishora. Check your connection and try again.';
}
