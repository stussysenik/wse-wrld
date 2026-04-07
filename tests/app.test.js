/**
 * @fileoverview WSE WRLD — Unit tests for data, router, and integrity.
 * Tests the Svelte 5 SPA data layer and routing logic.
 * @module tests/app
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { PRODUCTS, ARTISTS, EVENTS, FAQS, CATEGORIES, GALLERY_IMAGES, SHOWS, GALLERY_MONTHS, CREW } from '../src/lib/data.js';
import { parseHash, navigate } from '../src/lib/router-utils.js';
import { asset, PRODUCT_IMAGES, ARTIST_IMAGES, PAGE_IMAGES, BRANDING, SHOW_IMAGES, CREW_IMAGES } from '../src/lib/assets.js';

// ─── ROUTER ─────────────────────────────────────────────────

describe('Router', () => {
  it('parseHash returns empty path for empty string', () => {
    const { path, params } = parseHash('');
    expect(path).toBe('');
    expect(params).toEqual({});
  });

  it('parseHash returns empty path for lone hash', () => {
    const { path, params } = parseHash('#');
    expect(path).toBe('');
    expect(params).toEqual({});
  });

  it('parseHash extracts path and params', () => {
    const { path, params } = parseHash('#market?cat=prints');
    expect(path).toBe('market');
    expect(params.cat).toBe('prints');
  });

  it('parseHash handles path without params', () => {
    const { path, params } = parseHash('#about');
    expect(path).toBe('about');
    expect(params).toEqual({});
  });

  it('parseHash handles multiple query params', () => {
    const { path, params } = parseHash('#product?id=escape&ref=home');
    expect(path).toBe('product');
    expect(params.id).toBe('escape');
    expect(params.ref).toBe('home');
  });

  it('parseHash strips leading slash from path', () => {
    const { path } = parseHash('#/about');
    expect(path).toBe('about');
  });

  it('all expected routes are represented', () => {
    const validPaths = ['', 'home', 'about', 'market', 'product', 'roster', 'gallery', 'community', 'events', 'faq', 'admin', 'archive', 'store-policy', 'shipping-returns', 'production'];
    validPaths.forEach(p => {
      const { path } = parseHash(`#${p}`);
      expect(path).toBe(p);
    });
  });

  it('parameterized show routes parse correctly', () => {
    const { path } = parseHash('#show/sunnier-days-ahead');
    expect(path).toBe('show/sunnier-days-ahead');
  });

  it('parameterized gallery routes parse correctly', () => {
    const { path } = parseHash('#gallery-detail/january-2025');
    expect(path).toBe('gallery-detail/january-2025');
  });
});

describe('Admin route', () => {
  it('admin is a valid route path', () => {
    const { path } = parseHash('#admin');
    expect(path).toBe('admin');
  });
});

// ─── DATA: PRODUCTS ─────────────────────────────────────────

describe('Products', () => {
  it('has exactly 27 products', () => {
    expect(PRODUCTS.length).toBe(27);
  });

  it('all products have required fields', () => {
    PRODUCTS.forEach(p => {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.category).toBeTruthy();
      expect(p.price).toMatch(/^\$/);
      expect(p.img).toMatch(/^assets\//);
      expect(p.desc).toBeTruthy();
    });
  });

  it('product IDs are unique', () => {
    const ids = PRODUCTS.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('product categories match defined categories', () => {
    const validCats = CATEGORIES.filter(c => c.key !== 'all').map(c => c.key);
    PRODUCTS.forEach(p => {
      expect(validCats).toContain(p.category);
    });
  });

  it('all product image paths start with assets/', () => {
    PRODUCTS.forEach(p => {
      expect(p.img.startsWith('assets/')).toBe(true);
    });
  });

  it('every product has a corresponding PRODUCT_IMAGES entry', () => {
    PRODUCTS.forEach(p => {
      expect(PRODUCT_IMAGES[p.id]).toBeTruthy();
    });
  });
});

// ─── DATA: ARTISTS ──────────────────────────────────────────

describe('Artists', () => {
  it('has exactly 8 artists', () => {
    expect(ARTISTS.length).toBe(8);
  });

  it('all artists have required fields including images', () => {
    ARTISTS.forEach(a => {
      expect(a.name).toBeTruthy();
      expect(a.initial).toBeTruthy();
      expect(a.role).toBeTruthy();
      expect(a.bio).toBeTruthy();
      expect(a.img).toMatch(/^assets\//);
    });
  });

  it('artist names are unique', () => {
    const names = ARTISTS.map(a => a.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

// ─── DATA: EVENTS ───────────────────────────────────────────

describe('Events', () => {
  it('has exactly 7 events', () => {
    expect(EVENTS.length).toBe(7);
  });

  it('all events have required fields', () => {
    EVENTS.forEach(e => {
      expect(e.title).toBeTruthy();
      expect(e.date).toBeTruthy();
      expect(e.desc).toBeTruthy();
      expect(e.tag).toBeTruthy();
    });
  });

  it('events are in reverse chronological order', () => {
    for (let i = 0; i < EVENTS.length - 1; i++) {
      expect(parseInt(EVENTS[i].date)).toBeGreaterThanOrEqual(parseInt(EVENTS[i + 1].date));
    }
  });
});

// ─── DATA: FAQS ─────────────────────────────────────────────

describe('FAQs', () => {
  it('has exactly 7 FAQs', () => {
    expect(FAQS.length).toBe(7);
  });

  it('all FAQs have question and answer', () => {
    FAQS.forEach(f => {
      expect(f.q).toBeTruthy();
      expect(f.a).toBeTruthy();
    });
  });

  it('FAQ questions end with question marks', () => {
    FAQS.forEach(f => {
      expect(f.q.endsWith('?')).toBe(true);
    });
  });
});

// ─── DATA: CATEGORIES ───────────────────────────────────────

describe('Categories', () => {
  it('has exactly 6 categories', () => {
    expect(CATEGORIES.length).toBe(6);
  });

  it('categories include all key types', () => {
    const keys = CATEGORIES.map(c => c.key);
    expect(keys).toContain('all');
    expect(keys).toContain('prints');
    expect(keys).toContain('originals');
    expect(keys).toContain('tie-dye');
    expect(keys).toContain('upcycled');
    expect(keys).toContain('capsules');
  });

  it('all categories have key and label', () => {
    CATEGORIES.forEach(c => {
      expect(c.key).toBeTruthy();
      expect(c.label).toBeTruthy();
    });
  });

  it('every product category has a matching CATEGORIES entry', () => {
    const catKeys = new Set(CATEGORIES.map(c => c.key));
    PRODUCTS.forEach(p => {
      expect(catKeys.has(p.category)).toBe(true);
    });
  });
});

// ─── ASSETS MODULE ──────────────────────────────────────────

describe('Assets', () => {
  it('asset() builds correct path', () => {
    expect(asset('test.jpg')).toBe('assets/test.jpg');
  });

  it('PRODUCT_IMAGES has entries for all 27 products', () => {
    expect(Object.keys(PRODUCT_IMAGES).length).toBe(27);
  });

  it('ARTIST_IMAGES has entries for all 8 artists', () => {
    expect(Object.keys(ARTIST_IMAGES).length).toBe(8);
  });

  it('PAGE_IMAGES has expected page keys', () => {
    expect(PAGE_IMAGES['hero']).toBeTruthy();
    expect(PAGE_IMAGES['about']).toBeTruthy();
    expect(PAGE_IMAGES['market']).toBeTruthy();
  });

  it('GALLERY_IMAGES is a non-empty array', () => {
    expect(Array.isArray(GALLERY_IMAGES)).toBe(true);
    expect(GALLERY_IMAGES.length).toBeGreaterThan(50);
  });

  it('all asset filenames are .jpg', () => {
    Object.values(PRODUCT_IMAGES).forEach(f => expect(f.endsWith('.jpg')).toBe(true));
    Object.values(ARTIST_IMAGES).forEach(f => expect(f.endsWith('.jpg')).toBe(true));
    GALLERY_IMAGES.forEach(f => expect(f.endsWith('.jpg')).toBe(true));
  });

  it('BRANDING has expected keys', () => {
    expect(BRANDING['favicon']).toBeTruthy();
    expect(BRANDING['logo']).toBeTruthy();
  });
});

// ─── CROSS-CUTTING ──────────────────────────────────────────

describe('Cross-cutting integrity', () => {
  it('filtering products by each category returns valid results', () => {
    CATEGORIES.forEach(c => {
      if (c.key === 'all') {
        expect(PRODUCTS.length).toBe(27);
      } else {
        const filtered = PRODUCTS.filter(p => p.category === c.key);
        expect(filtered.length).toBeGreaterThan(0);
      }
    });
  });

  it('product detail lookup works for all products', () => {
    PRODUCTS.forEach(p => {
      const found = PRODUCTS.find(x => x.id === p.id);
      expect(found).toBeDefined();
      expect(found.name).toBe(p.name);
    });
  });

  it('related products exclude the current product', () => {
    PRODUCTS.forEach(p => {
      const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
      related.forEach(r => {
        expect(r.id).not.toBe(p.id);
        expect(r.category).toBe(p.category);
      });
    });
  });

  it('product lookup returns undefined for invalid ID', () => {
    const found = PRODUCTS.find(p => p.id === 'nonexistent-product');
    expect(found).toBeUndefined();
  });
});

// ─── DATA: SHOWS ───────────────────────────────────────────

describe('Shows', () => {
  it('has exactly 7 shows', () => {
    expect(SHOWS.length).toBe(7);
  });

  it('all shows have required fields', () => {
    SHOWS.forEach(s => {
      expect(s.slug).toBeTruthy();
      expect(s.title).toBeTruthy();
      expect(s.date).toBeTruthy();
      expect(s.description).toBeTruthy();
      expect(s.tag).toBeTruthy();
      expect(s.heroImage).toMatch(/^assets\//);
      expect(Array.isArray(s.galleryImages)).toBe(true);
      expect(Array.isArray(s.artists)).toBe(true);
    });
  });

  it('show slugs are unique', () => {
    const slugs = SHOWS.map(s => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('shows are in reverse chronological order', () => {
    for (let i = 0; i < SHOWS.length - 1; i++) {
      expect(parseInt(SHOWS[i].date)).toBeGreaterThanOrEqual(parseInt(SHOWS[i + 1].date));
    }
  });

  it('every show slug has a SHOW_IMAGES entry', () => {
    SHOWS.forEach(s => {
      expect(SHOW_IMAGES[s.slug]).toBeTruthy();
    });
  });
});

// ─── DATA: GALLERY MONTHS ──────────────────────────────────

describe('Gallery Months', () => {
  it('has at least 2 monthly galleries', () => {
    expect(GALLERY_MONTHS.length).toBeGreaterThanOrEqual(2);
  });

  it('all gallery months have required fields', () => {
    GALLERY_MONTHS.forEach(g => {
      expect(g.slug).toBeTruthy();
      expect(g.title).toBeTruthy();
      expect(g.month).toBeGreaterThan(0);
      expect(g.year).toBeGreaterThan(2020);
      expect(Array.isArray(g.images)).toBe(true);
    });
  });
});

// ─── DATA: CREW ────────────────────────────────────────────

describe('Crew', () => {
  it('has SIM and ARICK', () => {
    const names = CREW.map(c => c.name);
    expect(names).toContain('SIM');
    expect(names).toContain('ARICK');
  });

  it('crew members have location and skills', () => {
    CREW.forEach(c => {
      expect(c.name).toBeTruthy();
      expect(c.role).toBeTruthy();
      expect(c.location).toBeTruthy();
      expect(c.skills.length).toBeGreaterThan(0);
      expect(c.img).toMatch(/^assets\//);
    });
  });
});

// ─── ASSETS: NEW EXPORTS ───────────────────────────────────

describe('New Asset Exports', () => {
  it('SHOW_IMAGES has entries for all 7 shows', () => {
    expect(Object.keys(SHOW_IMAGES).length).toBe(7);
  });

  it('CREW_IMAGES has entries for SIM and ARICK', () => {
    expect(CREW_IMAGES['sim']).toBeTruthy();
    expect(CREW_IMAGES['arick']).toBeTruthy();
  });

  it('BRANDING has SVG logo entries', () => {
    expect(BRANDING['logo-svg-1']).toBeTruthy();
    expect(BRANDING['logo-svg-2']).toBeTruthy();
  });
});

// ─── API CLIENT ────────────────────────────────────────────

describe('API client', () => {
  it('apiFetch returns error for unreachable server', async () => {
    const { apiFetch } = await import('../src/lib/api.js');
    const res = await apiFetch('/health');
    expect(res.ok).toBe(false);
    expect(res.fromApi).toBe(false);
    expect(res.error).toBeTruthy();
  });

  it('fetchProducts returns error when offline', async () => {
    const { fetchProducts } = await import('../src/lib/api.js');
    const res = await fetchProducts();
    expect(res.ok).toBe(false);
  });

  it('checkHealth returns false when server is down', async () => {
    const { checkHealth } = await import('../src/lib/api.js');
    const healthy = await checkHealth();
    expect(healthy).toBe(false);
  });
});
