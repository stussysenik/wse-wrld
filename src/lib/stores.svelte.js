/**
 * @fileoverview WSE WRLD — Svelte 5 reactive stores with API + offline fallback.
 * Tries the Phoenix API first. If unreachable, falls back to static data.
 * Uses Svelte 5 runes ($state, $effect).
 *
 * @module lib/stores
 */

import { PRODUCTS, ARTISTS, EVENTS, FAQS, GALLERY_IMAGES, SHOWS, GALLERY_MONTHS } from './data.js';
import { fetchProducts, fetchArtists, fetchEvents, fetchFaqs, fetchGallery, fetchShows, fetchShow, fetchGalleries, fetchGalleryMonth, checkHealth } from './api.js';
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

/**
 * Load all shows.
 * @returns {Promise<import('./data.js').Show[]>}
 */
export async function loadShows() {
  if (apiAvailable) {
    const res = await fetchShows();
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeShow);
    }
  }
  return SHOWS;
}

/**
 * Load a single show by slug.
 * @param {string} slug - Show slug
 * @returns {Promise<import('./data.js').Show | null>}
 */
export async function loadShow(slug) {
  if (apiAvailable) {
    const res = await fetchShow(slug);
    if (res.ok && res.data) {
      return normalizeShow(res.data);
    }
  }
  return SHOWS.find(s => s.slug === slug) ?? null;
}

/**
 * Load all monthly galleries.
 * @returns {Promise<import('./data.js').GalleryMonth[]>}
 */
export async function loadGalleryMonths() {
  if (apiAvailable) {
    const res = await fetchGalleries();
    if (res.ok && Array.isArray(res.data)) {
      return res.data.map(normalizeGalleryMonth);
    }
  }
  return GALLERY_MONTHS;
}

/**
 * Load a single monthly gallery by slug.
 * @param {string} slug - Gallery slug
 * @returns {Promise<import('./data.js').GalleryMonth | null>}
 */
export async function loadGalleryMonth(slug) {
  if (apiAvailable) {
    const res = await fetchGalleryMonth(slug);
    if (res.ok && res.data) {
      return normalizeGalleryMonth(res.data);
    }
  }
  return GALLERY_MONTHS.find(g => g.slug === slug) ?? null;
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

/**
 * Normalize API show to match frontend Show type.
 * @param {Record<string, any>} s - API show object
 * @returns {import('./data.js').Show}
 */
function normalizeShow(s) {
  return {
    slug: s.slug,
    title: s.title,
    date: s.date,
    description: s.description,
    tag: s.tag,
    heroImage: s.hero_image,
    galleryImages: JSON.parse(s.gallery_images || '[]'),
    artists: JSON.parse(s.artists || '[]'),
  };
}

/**
 * Normalize API gallery month to match frontend GalleryMonth type.
 * @param {Record<string, any>} g - API gallery month object
 * @returns {import('./data.js').GalleryMonth}
 */
function normalizeGalleryMonth(g) {
  return {
    slug: g.slug,
    title: g.title,
    month: g.month,
    year: g.year,
    images: JSON.parse(g.images || '[]'),
  };
}
