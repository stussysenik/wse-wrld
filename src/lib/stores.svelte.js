/**
 * @fileoverview WSE WRLD — Svelte 5 reactive stores with API + offline fallback.
 * Tries the Phoenix API first. If unreachable, falls back to static data.
 * Uses Svelte 5 runes ($state, $effect).
 *
 * @module lib/stores
 */

import { PRODUCTS, ARTISTS, EVENTS, FAQS, GALLERY_IMAGES } from './data.js';
import { fetchProducts, fetchArtists, fetchEvents, fetchFaqs, fetchGallery, checkHealth } from './api.js';
import { asset } from './assets.js';

/** @type {boolean} Whether the API is available */
let apiAvailable = $state(false);

/** @type {boolean} Whether we've checked the API */
let apiChecked = $state(false);

/**
 * Check API availability on first load.
 * Runs once, sets apiAvailable flag.
 */
export async function initApi() {
  if (apiChecked) return;
  apiAvailable = await checkHealth();
  apiChecked = true;
}

/**
 * Get whether the API is connected.
 * @returns {boolean}
 */
export function isApiConnected() {
  return apiAvailable;
}

/**
 * Load products, with optional category filter.
 * Returns API data if available, otherwise static fallback.
 * @param {string} [category] - Category filter
 * @returns {Promise<import('./data.js').Product[]>}
 */
export async function loadProducts(category) {
  if (apiAvailable) {
    const res = await fetchProducts(category);
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeProduct);
    }
  }
  // Fallback to static data
  if (category && category !== 'all') {
    return PRODUCTS.filter(p => p.category === category);
  }
  return PRODUCTS;
}

/**
 * Load a single product by ID/slug.
 * @param {string} id - Product slug
 * @returns {Promise<import('./data.js').Product | null>}
 */
export async function loadProduct(id) {
  if (apiAvailable) {
    const res = await fetchProducts();
    if (res.ok && Array.isArray(res.data)) {
      const found = res.data.find(p => p.slug === id);
      if (found) return normalizeProduct(found);
    }
  }
  return PRODUCTS.find(p => p.id === id) ?? null;
}

/**
 * Load all artists.
 * @returns {Promise<import('./data.js').Artist[]>}
 */
export async function loadArtists() {
  if (apiAvailable) {
    const res = await fetchArtists();
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeArtist);
    }
  }
  return ARTISTS;
}

/**
 * Load all events.
 * @returns {Promise<import('./data.js').Event[]>}
 */
export async function loadEvents() {
  if (apiAvailable) {
    const res = await fetchEvents();
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeEvent);
    }
  }
  return EVENTS;
}

/**
 * Load all FAQs.
 * @returns {Promise<import('./data.js').FAQ[]>}
 */
export async function loadFaqs() {
  if (apiAvailable) {
    const res = await fetchFaqs();
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeFaq);
    }
  }
  return FAQS;
}

/**
 * Load gallery images.
 * @returns {Promise<string[]>}
 */
export async function loadGallery() {
  if (apiAvailable) {
    const res = await fetchGallery();
    if (res.ok && Array.isArray(res.data)) {
      return res.data;
    }
  }
  return GALLERY_IMAGES.map(img => asset(img));
}

// ─── NORMALIZERS ────────────────────────────────────────────
// Transform API JSON into the shape our Svelte components expect.

/**
 * Normalize API product to match frontend Product type.
 * @param {Record<string, any>} p - API product object
 * @returns {import('./data.js').Product}
 */
function normalizeProduct(p) {
  return {
    id: p.slug,
    name: p.name,
    category: p.category,
    price: p.price,
    img: p.image,
    desc: p.description,
  };
}

/**
 * Normalize API artist to match frontend Artist type.
 * @param {Record<string, any>} a - API artist object
 * @returns {import('./data.js').Artist}
 */
function normalizeArtist(a) {
  return {
    name: a.name,
    initial: a.initial,
    role: a.role,
    bio: a.bio,
    img: a.image,
  };
}

/**
 * Normalize API event to match frontend Event type.
 * @param {Record<string, any>} e - API event object
 * @returns {import('./data.js').Event}
 */
function normalizeEvent(e) {
  return {
    title: e.title,
    date: e.date,
    desc: e.description,
    tag: e.tag,
  };
}

/**
 * Normalize API FAQ to match frontend FAQ type.
 * @param {Record<string, any>} f - API FAQ object
 * @returns {import('./data.js').FAQ}
 */
function normalizeFaq(f) {
  return {
    q: f.question,
    a: f.answer,
  };
}
