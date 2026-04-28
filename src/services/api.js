const BASE_URL = 'http://localhost:4506/api';

const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() && { Authorization: `Bearer ${getToken()}` })
});

const handle = async (res) => {
  const data = await res.json();
  return data;
};

// ─── AUTH ───────────────────────────────────────────────
export const loginAPI = (email, password) =>
  fetch(`${BASE_URL}/auth/login`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ email, password })
  }).then(handle);

export const registerAPI = (name, email, password) =>
  fetch(`${BASE_URL}/auth/register`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ name, email, password })
  }).then(handle);

export const getMeAPI = () =>
  fetch(`${BASE_URL}/auth/me`, { headers: headers() }).then(handle);

// ─── PRODUCTS ────────────────────────────────────────────
export const getFlashOffersAPI = () =>
  fetch(`${BASE_URL}/products/flash`).then(handle);

export const getProductsAPI = (query = '') =>
  fetch(`${BASE_URL}/products?${query}`).then(handle);

export const getProductByIdAPI = (id) =>
  fetch(`${BASE_URL}/products/${id}`).then(handle);

// ─── PARTNERS ────────────────────────────────────────────
export const getPartnersAPI = () =>
  fetch(`${BASE_URL}/partners`).then(handle);

// يرجع الـ partner + products بتاعته معاً في data.data
export const getPartnerByKeyAPI = (key) =>
  fetch(`${BASE_URL}/partners/${key}`).then(handle);

// ─── ORDERS ──────────────────────────────────────────────
export const createOrderAPI = (items, paymentMethod, paymentDetails = {}) =>
  fetch(`${BASE_URL}/orders`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ items, paymentMethod, paymentDetails })
  }).then(handle);

export const getMyOrdersAPI = () =>
  fetch(`${BASE_URL}/orders/my`, { headers: headers() }).then(handle);

export const getOrderByIdAPI = (id) =>
  fetch(`${BASE_URL}/orders/${id}`, { headers: headers() }).then(handle);

// ─── DONATIONS ───────────────────────────────────────────
export const createDonationAPI = (productId, productName, productPrice, charity) =>
  fetch(`${BASE_URL}/donations`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ productId, productName, productPrice, charity })
  }).then(handle);

export const getMyDonationsAPI = () =>
  fetch(`${BASE_URL}/donations/my`, { headers: headers() }).then(handle);

export const trackDonationAPI = (id) =>
  fetch(`${BASE_URL}/donations/${id}/track`, { headers: headers() }).then(handle);

// ─── CART (sync to server) ───────────────────────────────
export const syncCartAPI = (items) =>
  fetch(`${BASE_URL}/cart/sync`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ items })
  }).then(handle);

export const getServerCartAPI = () =>
  fetch(`${BASE_URL}/cart`, { headers: headers() }).then(handle);

export const clearServerCartAPI = () =>
  fetch(`${BASE_URL}/cart`, { method: 'DELETE', headers: headers() }).then(handle);

// ─── STATS ───────────────────────────────────────────────
export const getImpactStatsAPI = () =>
  fetch(`${BASE_URL}/stats/impact`).then(handle);