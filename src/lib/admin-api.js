/**
 * @fileoverview WSE WRLD — Admin API write operations.
 * CRUD operations for products, artists, events, and FAQs.
 * @module lib/admin-api
 */

import { apiWrite } from './api.js';

// ─── PRODUCTS ───────────────────────────────────────────────

/** @param {Record<string, any>} product */
export const createProduct = (product) => apiWrite('/products', 'POST', { product });

/** @param {string} slug @param {Record<string, any>} product */
export const updateProduct = (slug, product) => apiWrite(`/products/${slug}`, 'PUT', { product });

/** @param {string} slug */
export const deleteProduct = (slug) => apiWrite(`/products/${slug}`, 'DELETE');

// ─── ARTISTS ────────────────────────────────────────────────

/** @param {Record<string, any>} artist */
export const createArtist = (artist) => apiWrite('/artists', 'POST', { artist });

/** @param {string} slug @param {Record<string, any>} artist */
export const updateArtist = (slug, artist) => apiWrite(`/artists/${slug}`, 'PUT', { artist });

/** @param {string} slug */
export const deleteArtist = (slug) => apiWrite(`/artists/${slug}`, 'DELETE');

// ─── EVENTS ─────────────────────────────────────────────────

/** @param {Record<string, any>} event */
export const createEvent = (event) => apiWrite('/events', 'POST', { event });

/** @param {number} id @param {Record<string, any>} event */
export const updateEvent = (id, event) => apiWrite(`/events/${id}`, 'PUT', { event });

/** @param {number} id */
export const deleteEvent = (id) => apiWrite(`/events/${id}`, 'DELETE');

// ─── FAQS ───────────────────────────────────────────────────

/** @param {Record<string, any>} faq */
export const createFaq = (faq) => apiWrite('/faqs', 'POST', { faq });

/** @param {number} id @param {Record<string, any>} faq */
export const updateFaq = (id, faq) => apiWrite(`/faqs/${id}`, 'PUT', { faq });

/** @param {number} id */
export const deleteFaq = (id) => apiWrite(`/faqs/${id}`, 'DELETE');
