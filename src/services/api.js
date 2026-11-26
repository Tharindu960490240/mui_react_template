/**
 * API layer. Pages call these functions — never fetch() directly — so swapping
 * dummy data for a real backend only touches this file.
 */
import * as mock from '@/data/mock';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';
const USE_MOCK = !BASE_URL;
const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms));

async function request(path, { method = 'GET', body, headers } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.text()) || res.statusText);
  return res.status === 204 ? null : res.json();
}

export const api = {
  getUsers: async () => (USE_MOCK ? (await delay(), mock.users) : request('/users')),
  getUser: async (id) => (USE_MOCK ? (await delay(), mock.users.find((u) => u.id === Number(id))) : request(`/users/${id}`)),
  getProducts: async () => (USE_MOCK ? (await delay(), mock.products) : request('/products')),
  getOrders: async () => (USE_MOCK ? (await delay(), mock.orders) : request('/orders')),
  login: async (credentials) => (USE_MOCK ? (await delay(900), { token: 'demo-token', user: mock.currentUser }) : request('/auth/login', { method: 'POST', body: credentials })),
};
