/**
 * @fileoverview WSE WRLD — Router utilities (pure JS, no runes).
 * Provides parseHash and navigate as pure functions.
 *
 * @module lib/router-utils
 */

/**
 * Parse a hash string into path and query params.
 * Works with or without a leading '#'.
 * @param {string} hash
 * @returns {{ path: string, params: Record<string, string> }}
 */
export function parseHash(hash) {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  const [path, query] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(query || ''));
  return { path: path.replace(/^\//, ''), params };
}

/**
 * Navigate to a hash route.
 * @param {string} path — route path (e.g. 'market?cat=prints')
 */
export function navigate(path) {
  if (typeof location !== 'undefined') {
    location.hash = path;
  }
}
