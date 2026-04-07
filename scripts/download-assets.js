#!/usr/bin/env node

/**
 * @fileoverview Download missing WSE Wix static assets.
 * Fetches images, SVGs, and media not yet in public/assets/.
 *
 * Usage: node scripts/download-assets.js
 */

import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const ASSETS_DIR = join(import.meta.dirname, '..', 'public', 'assets');
const SVG_DIR = join(ASSETS_DIR, 'svg');

mkdirSync(SVG_DIR, { recursive: true });

/** Wix static media base URLs */
const WIX_BASE = 'https://static.wixstatic.com/media';
const WIX_SHAPES = 'https://static.wixstatic.com/shapes';

/**
 * Assets to download — only those NOT already in public/assets/
 * Format: { filename, url }
 */
const ASSETS = [
  // ─── SVG Brand Logos (use /shapes/ prefix for SVGs) ───
  {
    filename: 'svg/wse-logo-1.svg',
    url: `${WIX_SHAPES}/67edff_2db8c8ce964b4a93b81976d5591e05f6.svg`,
  },
  {
    filename: 'svg/wse-logo-2.svg',
    url: `${WIX_SHAPES}/67edff_8e5c56e581bc43e6a50c1d962b935e06.svg`,
  },

  // ─── Crew Photos (SIM & ARICK) ───
  {
    filename: '67edff_sim_portrait.jpg',
    url: `${WIX_BASE}/67edff_f730c362c15b4d74a38c4617f32110d9~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_f730c362c15b4d74a38c4617f32110d9~mv2.jpg`,
  },
  {
    filename: '67edff_arick_portrait.jpg',
    url: `${WIX_BASE}/67edff_f77058ef15a94de2b5ff5239f0f10bc4~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_f77058ef15a94de2b5ff5239f0f10bc4~mv2.jpg`,
  },

  // ─── Show Hero Images ───
  // Wholesome Era 1
  {
    filename: '67edff_d00a4775c7374acb8b1810589393daf1.jpg',
    url: `${WIX_BASE}/67edff_d00a4775c7374acb8b1810589393daf1~mv2.jpg/v1/fill/w_800,h_600,al_c,q_80/67edff_d00a4775c7374acb8b1810589393daf1~mv2.jpg`,
  },
  // Sunnier Days Ahead
  {
    filename: '67edff_05d4c2a1233d41438da83f74e1206813.jpg',
    url: `${WIX_BASE}/67edff_05d4c2a1233d41438da83f74e1206813~mv2.jpg/v1/fill/w_800,h_600,al_c,q_80/67edff_05d4c2a1233d41438da83f74e1206813~mv2.jpg`,
  },
  // Main hero
  {
    filename: '67edff_0fff8d45e2f64c869673db27da114db0.jpg',
    url: `${WIX_BASE}/67edff_0fff8d45e2f64c869673db27da114db0~mv2.jpg/v1/fill/w_800,h_800,al_c,q_80/67edff_0fff8d45e2f64c869673db27da114db0~mv2.jpg`,
  },

  // ─── Brand Elements (PNG) ───
  {
    filename: '67edff_221c4c6dac6149dcb2f2e1181cc85929.png',
    url: `${WIX_BASE}/67edff_221c4c6dac6149dcb2f2e1181cc85929~mv2.png/v1/fill/w_298,h_110,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/67edff_221c4c6dac6149dcb2f2e1181cc85929~mv2.png`,
  },

  // ─── Additional Show/Event Gallery Images ───
  // WE2 show
  {
    filename: '67edff_b48936e957ca47bfbb1f56346729ca5b.jpg',
    url: `${WIX_BASE}/67edff_b48936e957ca47bfbb1f56346729ca5b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_b48936e957ca47bfbb1f56346729ca5b~mv2.jpg`,
  },
  // WE3 show
  {
    filename: '67edff_c48231859e514116ab4d83cc171c5ccd.jpg',
    url: `${WIX_BASE}/67edff_c48231859e514116ab4d83cc171c5ccd~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_c48231859e514116ab4d83cc171c5ccd~mv2.jpg`,
  },
  // Wholesome Holidayz
  {
    filename: '67edff_da3bd8f4a0864906ae83d26387a5763e.jpg',
    url: `${WIX_BASE}/67edff_da3bd8f4a0864906ae83d26387a5763e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_da3bd8f4a0864906ae83d26387a5763e~mv2.jpg`,
  },
  // Art Intelligence
  {
    filename: '67edff_e22b6588ab4847fabfa00d33f94b707b.jpg',
    url: `${WIX_BASE}/67edff_e22b6588ab4847fabfa00d33f94b707b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_e22b6588ab4847fabfa00d33f94b707b~mv2.jpg`,
  },
  // 21 Hours Wishes
  {
    filename: '67edff_8bc80441ce97493599d1162941aec861.jpg',
    url: `${WIX_BASE}/67edff_8bc80441ce97493599d1162941aec861~mv2.jpg/v1/fill/w_600,h_600,al_c,q_80/67edff_8bc80441ce97493599d1162941aec861~mv2.jpg`,
  },

  // ─── Favicon (PNG version for app icon) ───
  {
    filename: '67edff_5fe3171449cc4697b3d72fda7fa5643c.png',
    url: `${WIX_BASE}/67edff_5fe3171449cc4697b3d72fda7fa5643c~mv2.png/v1/fill/w_192,h_192,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/67edff_5fe3171449cc4697b3d72fda7fa5643c~mv2.png`,
  },
];

async function downloadAsset({ filename, url }) {
  const dest = join(ASSETS_DIR, filename);
  if (existsSync(dest)) {
    return { filename, status: 'skipped' };
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(dest, buf);
    return { filename, status: 'downloaded', bytes: buf.length };
  } catch (err) {
    return { filename, status: 'failed', error: err.message };
  }
}

// Also check which existing jpg assets might already exist
function filterNeeded() {
  const existing = new Set(readdirSync(ASSETS_DIR));
  return ASSETS.filter((a) => {
    // For svg/ subdir files, check differently
    if (a.filename.startsWith('svg/')) {
      return !existsSync(join(ASSETS_DIR, a.filename));
    }
    return !existing.has(a.filename);
  });
}

async function main() {
  console.log('WSE Asset Downloader');
  console.log('====================\n');

  const needed = filterNeeded();
  console.log(`Found ${needed.length} assets to download (${ASSETS.length - needed.length} already exist)\n`);

  if (needed.length === 0) {
    console.log('All assets up to date!');
    return;
  }

  const results = await Promise.allSettled(needed.map(downloadAsset));

  let downloaded = 0;
  let failed = 0;
  let totalBytes = 0;

  for (const r of results) {
    const { filename, status, bytes, error } = r.value || r.reason || {};
    if (status === 'downloaded') {
      downloaded++;
      totalBytes += bytes || 0;
      console.log(`  ✓ ${filename} (${(bytes / 1024).toFixed(1)}KB)`);
    } else if (status === 'failed') {
      failed++;
      console.log(`  ✗ ${filename}: ${error}`);
    }
  }

  console.log(`\nSummary: ${downloaded} downloaded, ${failed} failed, ${totalBytes > 0 ? (totalBytes / 1024 / 1024).toFixed(1) + 'MB total' : ''}`);
}

main();
