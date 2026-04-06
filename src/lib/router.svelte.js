/**
 * @fileoverview WSE WRLD — Hash-based SPA router with reactive state.
 * Svelte 5 module using $state runes for current route tracking.
 * Re-exports parseHash and navigate from router-utils.js.
 *
 * @module lib/router
 */

export { parseHash, navigate } from './router-utils.js';
import { parseHash } from './router-utils.js';

/** @type {string} Current route path */
let currentPath = $state('');

/** @type {Record<string, string>} Current route query params */
let currentParams = $state({});

/**
 * Update reactive state from current hash.
 * Called on hashchange and initial load.
 */
function syncFromHash() {
  if (typeof location === 'undefined') return;
  const { path, params } = parseHash(location.hash);
  currentPath = path;
  currentParams = params;
}

/**
 * Get the current route path (reactive).
 * @returns {string}
 */
export function getPath() {
  return currentPath;
}

/**
 * Get the current route params (reactive).
 * @returns {Record<string, string>}
 */
export function getParams() {
  return currentParams;
}

// Initialize on module load (browser only)
if (typeof window !== 'undefined') {
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
}
