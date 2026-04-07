/**
 * @fileoverview WSE WRLD — Phoenix API client with offline fallback.
 * Fetches data from the Elixir/Phoenix backend. Falls back to static
 * data when the API is unreachable (offline-first for Tauri).
 *
 * @module lib/api
 */

/** @type {string} Base URL for the Phoenix API */
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

/** @type {number} Request timeout in ms */
const TIMEOUT_MS = 3000;

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} ok - Whether the request succeeded
 * @property {any} data - Response data (from `data` key in JSON)
 * @property {string} [error] - Error message if request failed
 * @property {boolean} fromApi - Whether data came from the API (vs fallback)
 */

/**
 * Fetch JSON from the Phoenix API with timeout.
 * @param {string} path - API path (e.g. '/products')
 * @param {Record<string, string>} [params] - Query parameters
 * @returns {Promise<ApiResponse>}
 */
export async function apiFetch(path, params = {}) {
  const url = new URL(`${API_BASE}${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url.toString(), {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' },
    });
    clearTimeout(timer);

    if (!res.ok) {
      return { ok: false, data: null, error: `HTTP ${res.status}`, fromApi: true };
    }

    const json = await res.json();
    return { ok: true, data: json.data ?? json, fromApi: true };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, data: null, error: err.message, fromApi: false };
  }
}

/**
 * Write to the Phoenix API (POST/PUT/DELETE).
 * @param {string} path - API path
 * @param {'POST'|'PUT'|'DELETE'} method - HTTP method
 * @param {Record<string, any>} [body] - Request body
 * @returns {Promise<ApiResponse>}
 */
export async function apiWrite(path, method, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      signal: controller.signal,
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    clearTimeout(timer);
    if (method === 'DELETE' && res.status === 204) {
      return { ok: true, data: null, fromApi: true };
    }
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      return { ok: false, data: null, error: json.errors || `HTTP ${res.status}`, fromApi: true };
    }
    const json = await res.json();
    return { ok: true, data: json.data ?? json, fromApi: true };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, data: null, error: err.message, fromApi: false };
  }
}

/**
 * Fetch products from the API, optionally filtered by category.
 * @param {string} [category] - Filter by category (omit for all)
 * @returns {Promise<ApiResponse>}
 */
export function fetchProducts(category) {
  const params = category && category !== 'all' ? { category } : {};
  return apiFetch('/products', params);
}

/**
 * Fetch a single product by slug.
 * @param {string} slug - Product slug/ID
 * @returns {Promise<ApiResponse>}
 */
export function fetchProduct(slug) {
  return apiFetch(`/products/${slug}`);
}

/**
 * Fetch all artists from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchArtists() {
  return apiFetch('/artists');
}

/**
 * Fetch all events from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchEvents() {
  return apiFetch('/events');
}

/**
 * Fetch all FAQs from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchFaqs() {
  return apiFetch('/faqs');
}

/**
 * Fetch gallery image list from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchGallery() {
  return apiFetch('/gallery');
}

/**
 * Fetch all shows from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchShows() {
  return apiFetch('/shows');
}

/**
 * Fetch a single show by slug.
 * @param {string} slug - Show slug
 * @returns {Promise<ApiResponse>}
 */
export function fetchShow(slug) {
  return apiFetch(`/shows/${slug}`);
}

/**
 * Fetch all monthly galleries from the API.
 * @returns {Promise<ApiResponse>}
 */
export function fetchGalleries() {
  return apiFetch('/galleries');
}

/**
 * Fetch a single monthly gallery by slug.
 * @param {string} slug - Gallery slug
 * @returns {Promise<ApiResponse>}
 */
export function fetchGalleryMonth(slug) {
  return apiFetch(`/galleries/${slug}`);
}

/**
 * Check if the API is reachable.
 * @returns {Promise<boolean>}
 */
export async function checkHealth() {
  const res = await apiFetch('/health');
  return res.ok;
}
