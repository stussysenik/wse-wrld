/**
 * @fileoverview WSE WRLD — Asset catalog.
 * Maps semantic names to downloaded Wix static assets (optimized 600px JPEG).
 * Convention: add new entries here, reference by key in data modules.
 *
 * To add a new asset:
 *   1. Drop the image in src/assets/
 *   2. Add a key here pointing to the filename
 *   3. Reference it in your product/page data
 *
 * @module assets
 */

/** @type {Record<string, string>} */
const ASSET_DIR = 'assets';

/**
 * Resolve an asset path.
 * @param {string} filename
 * @returns {string}
 */
export function asset(filename) {
  return `${ASSET_DIR}/${filename}`;
}

// ─── PRODUCT IMAGES ─────────────────────────────────────────
// Mapped from WSE Wix media library (67edff_ prefix = WSE account)

/** @type {Record<string, string>} Product image mapping */
export const PRODUCT_IMAGES = {
  'from-hart-st':     '67edff_0f52016fc4b440afa03dbeeed574bcc3.jpg',
  'masking':          '67edff_1f5b4366be164935bf6d9ecdd5e122fe.jpg',
  'home-no-8':        '67edff_222520ce6f2e4f29a6de96e6eb1711a7.jpg',
  'love-akki':        '67edff_234f8c61d0da46968e5a1c8947075fa8.jpg',
  'escape':           '67edff_2a981e86c3664f7da7f80fa4612f2356.jpg',
  'blue-boogie':      '67edff_326963f3396b46f191b200142fdec831.jpg',
  'ephemeral':        '67edff_32fe06e8b39742318ac4888d2c283a87.jpg',
  'upcycled-pants':   '67edff_36ff4ba25e8e4c6bb06bf7f0ffb24cf9.jpg',
  'upcycled-jeans':   '67edff_3f9307b81cb545f99069dfe6537157e5.jpg',
  'upcycled-sweater': '67edff_4073025a75c54634ad98563b6d6d3eab.jpg',
  'tie-dye-1':        '67edff_4d7d56cd38854cdabab62a276e10b85c.jpg',
  'tie-dye-2':        '67edff_4fb56c570e35498eb87f9ccd494b5d62.jpg',
  'wse-jersey':       '67edff_5998f0fc196f4483abac644975816673.jpg',
  'wse-gloves':       '67edff_5bc387a57da74d998dace19e7fa35afc.jpg',
  'gretnss-hats':     '67edff_61695b815db44aa09cb6bbc7e1f69b0f.jpg',
  'xuanwu':           '67edff_637be3dcc1e14893a2a1f386632f0309.jpg',
  'comets':           '67edff_63b64ca6e04b477f814551509536c25e.jpg',
  'mountain-view':    '67edff_651e2198c7e84e06bd99bf94dcdebdd5.jpg',
  'farewell':         '67edff_6889b7238b114981bbb519cabcb6ea97.jpg',
  'theias-wings':     '67edff_74b47d1aa7f14e7eb1828e217f1d1e88.jpg',
  'droplet':          '67edff_7b60120021364c0b90f21cfc0056b3fc.jpg',
  'bag-policy':       '67edff_7df219564695465b8f29ba6bee67fef7.jpg',
  '21-hours':         '67edff_8bc80441ce97493599d1162941aec861.jpg',
  'jia':              '67edff_9205788218bd4e3096fd7b42706df9e5.jpg',
  'cact-h2o':         '67edff_95afec738c504f57be190b2e9ede7563.jpg',
  'unititled':        '67edff_9a0b23ada8024c1e82f49306742ae0bc.jpg',
  'laoquans-death':   '67edff_a28de3c2fa3e4538924f2d0f33cf31e1.jpg',
};

// ─── PAGE / HERO IMAGES ─────────────────────────────────────

/** @type {Record<string, string>} Page-level hero/background images (verified from ASSET_MANIFEST) */
export const PAGE_IMAGES = {
  'hero':             '67edff_0fff8d45e2f64c869673db27da114db0.jpg',  // homepage
  'about':            '11062b_cef3b719166a4815b446d4dcfcb6120d.jpg',  // about page
  'community':        '67edff_a8123669a62242c6ae918403a3f8721e.jpg',  // community page
  'events':           '67edff_d00a4775c7374acb8b1810589393daf1.jpg',  // wholesome-era page
  'sunnier-days':     '67edff_05d4c2a1233d41438da83f74e1206813.jpg',  // sunnier-days-ahead page
  'market':           '67edff_07be06a96cd04136b33406e81ecf2db2.jpg',  // market page
  'roster':           '67edff_ed13cc2565a34eaba3d2a1fb1091337a.jpg',  // roster page
};

// ─── ARTIST IMAGES ──────────────────────────────────────────

/** @type {Record<string, string>} Artist profile images */
export const ARTIST_IMAGES = {
  'prince-palace':    '67edff_f730c362c15b4d74a38c4617f32110d9.jpg',
  'love-akki':        '67edff_f77058ef15a94de2b5ff5239f0f10bc4.jpg',
  'jia':              '67edff_f74b153d52564389a997f7d3c36238ec.jpg',
  'theia':            '67edff_f3df6e79b8b74f9a85327ebda0f5c6d5.jpg',
  'gretnss':          '67edff_f2d1a331c62a4e73a111dd86868ba2c4.jpg',
  'mlsc':             '67edff_f0a233d8dcab4aeba83a7ed30978aee3.jpg',
  'hart-st':          '67edff_eee11bec57844ef8aa79cb827198ab1b.jpg',
  'ephemeral':        '67edff_ea6d9e531b6446aca41971ea814cc1c7.jpg',
};

// ─── GALLERY IMAGES ─────────────────────────────────────────
// Extra images for gallery pages, event photos, etc.

/** @type {string[]} Gallery images (shows, events, community photos) */
export const GALLERY_IMAGES = [
  '67edff_01d2bed99c2a4330bdf80cf236ec0dda.jpg',
  '67edff_05d4c2a1233d41438da83f74e1206813.jpg',
  '67edff_07be06a96cd04136b33406e81ecf2db2.jpg',
  '67edff_0a81e774c2954aa3bc9423db5a1ae07e.jpg',
  '67edff_0bd75daf6b2d44e995a01bc1095566b9.jpg',
  '67edff_0bf67298c8744b44b3b6d19ed42b0d8a.jpg',
  '67edff_11cfa6837e254388b3221e98060135af.jpg',
  '67edff_13092141bc5346699332a8243ff1e523.jpg',
  '67edff_151f6134b7d84551ba7888a4e63b7c9b.jpg',
  '67edff_1884a96164a14f1bb8fcff4fad666126.jpg',
  '67edff_1aecc37fe4bd4e8a8696fda2ef968f7c.jpg',
  '67edff_1e21af4e97db41e78430b6d7ae305b1b.jpg',
  '67edff_20c8e85b07954b4b9c35a86e71fba69a.jpg',
  '67edff_271ce681ec36455daa219f55734b4e3d.jpg',
  '67edff_287a1632bb0d4908a43f9f309b0fcaf9.jpg',
  '67edff_2a2dbc5c6bf843c5944eb3a52b1612c5.jpg',
  '67edff_2b832cc457d44646a1a948f6239efa1b.jpg',
  '67edff_2dfda4dea16a45f8a512087c9ed43558.jpg',
  '67edff_2f281f059506459ebac2e9362e01e57c.jpg',
  '67edff_36b527d0ea6548bd8686b7a9de081678.jpg',
  '67edff_3bb9414550e84dc5bbaf7744bfdd98fc.jpg',
  '67edff_429ce5577b2b4ff6aaa23beaedc2e983.jpg',
  '67edff_429e2df38b124e6fb87ff54b70a53229.jpg',
  '67edff_4b0251fe20aa4fae92051e7d11f6813a.jpg',
  '67edff_51b9d908e230464eba4b90cd193438d5.jpg',
  '67edff_537172fbba884f4f86307d3780a64475.jpg',
  '67edff_577e618171a14730824aed86a60e569a.jpg',
  '67edff_5a726719c9a8474f91b778fba00f99e0.jpg',
  '67edff_5ca0385a5025435a88ee906a4606ae73.jpg',
  '67edff_5fe3171449cc4697b3d72fda7fa5643c.jpg',
  '67edff_6797d2cf4de840fd8221087e8b54b11a.jpg',
  '67edff_684b1788a6224a55865d94e7ca0d0557.jpg',
  '67edff_6c164702466449e09a3caa60aa738cb8.jpg',
  '67edff_6d9c3935f79a4c5bafa6deba03e6aa7ef000.jpg',
  '67edff_6d9c3935f79a4c5bafa6deba03e6aa7ef001.jpg',
  '67edff_6d9c3935f79a4c5bafa6deba03e6aa7ef002.jpg',
  '67edff_6d9c3935f79a4c5bafa6deba03e6aa7ef003.jpg',
  '67edff_6f48699c33b5427f9b62fe5e9e85c7a2.jpg',
  '67edff_6f61e8d319cb4e299bd7fdc3451f3e68.jpg',
  '67edff_6f8d061d4d5e4cd4adf706e9ba2adca9.jpg',
  '67edff_7f327f4850cf4130ae7f922e9eeba3f8.jpg',
  '67edff_797ce331660a46eda6ec7e0a45fa041b.jpg',
  '67edff_81d9d94560eb45efa712938cf5ec9273.jpg',
  '67edff_838ac6f976d94dd58afb9e6ed389a79d.jpg',
  '67edff_841d50c21201448ba683abc92b2afdae.jpg',
  '67edff_8d0aba86058c4951915f5630bbe8e7ae.jpg',
  '67edff_8f5515b273284a919f51581a320b7773.jpg',
  '67edff_90aa060865ee4326985859fba4c19739.jpg',
  '67edff_92817e49fd974f8da731343a960f695a.jpg',
  '67edff_9514f38c960046ad950b31c31582c4f7.jpg',
  '67edff_96a868874d944261b84a07e6f947b025.jpg',
  '67edff_9883f9eaa18446ad87d5ea697264ba02.jpg',
  '67edff_994d3acaf6284727a9144d86736aa3cc.jpg',
  '67edff_99bea25caba44cfbaab29a04795a0ace.jpg',
  '67edff_9e38dd828670454d9f94bf7976ece318.jpg',
  '67edff_a218c869620c44e4bfcffe70038bef73.jpg',
  '67edff_a6dfe3e63fab4b0191ad2036e4a5f852f000.jpg',
  '67edff_a9eac3d42dd74dab94d167608882afb8.jpg',
  '67edff_ab0819cdbf7247a1964848cf5eb56d67.jpg',
  '67edff_b48936e957ca47bfbb1f56346729ca5b.jpg',
  '67edff_b5fefcae7a2c41048abb40378812f5ff.jpg',
  '67edff_b6cebec9c9e74fbb9b131d1db6cbaf5d.jpg',
  '67edff_b785be1f2eeb4b688635e55ee517ba7d.jpg',
  '67edff_b9c2dab08e7c490395c2824e5fa3efe3f000.jpg',
  '67edff_b9c2dab08e7c490395c2824e5fa3efe3f001.jpg',
  '67edff_b9c2dab08e7c490395c2824e5fa3efe3f002.jpg',
  '67edff_b9c2dab08e7c490395c2824e5fa3efe3f003.jpg',
  '67edff_bfac667a2fd843608612800c2b74273d.jpg',
  '67edff_c48231859e514116ab4d83cc171c5ccd.jpg',
  '67edff_c696b4e914c848a28ccda9d323660d99.jpg',
  '67edff_c6cd90e9a0fb4c258f82694a443ed16d.jpg',
  '67edff_c7e2857505654d34b10e083361f5e11c.jpg',
  '67edff_ca6141894b6f48cbb6d77f6ac594c6ea.jpg',
  '67edff_cf52e3448786412ea5f1cc2511a57164.jpg',
  '67edff_d54d889719eb4fb2abaf4acdfca800d2.jpg',
  '67edff_d7ac9d9f85ce423c8edb63c0146e40b4.jpg',
  '67edff_da3bd8f4a0864906ae83d26387a5763e.jpg',
  '67edff_db0ad484fac340a6a0bb43ddffca9699.jpg',
  '67edff_e22b6588ab4847fabfa00d33f94b707b.jpg',
  '67edff_e4754567959e43458b6480aaa94edd72.jpg',
  '67edff_e4c727e481db47c890f7adeba01100af.jpg',
  '67edff_e65ecbb80517492f985e59b715b72252.jpg',
  '67edff_e8946f1196134eeabda85c0a19a3a3e1.jpg',
  '67edff_e89993d5d8bd477aaa3bd924bf07a354.jpg',
  '11062b_cef3b719166a4815b446d4dcfcb6120d.jpg',
  'ad420a_973b2717df6240c98a7091be5d8ac7e7.jpg',
  'ad420a_c01a3bf5b4c046a3aa249c6c1e7c7c75.jpg',
];

// ─── SHOW HERO IMAGES ───────────────────────────────────────

/** @type {Record<string, string>} Show/event hero images mapped by slug */
export const SHOW_IMAGES = {
  'wholesome-era':      '67edff_d00a4775c7374acb8b1810589393daf1.jpg',
  'we2':                '67edff_b48936e957ca47bfbb1f56346729ca5b.jpg',
  '21-hours-wishes':    '67edff_8bc80441ce97493599d1162941aec861.jpg',
  'wholesome-holidayz': '67edff_da3bd8f4a0864906ae83d26387a5763e.jpg',
  'art-intelligence':   '67edff_e22b6588ab4847fabfa00d33f94b707b.jpg',
  'we3-art-show':       '67edff_c48231859e514116ab4d83cc171c5ccd.jpg',
  'sunnier-days-ahead': '67edff_05d4c2a1233d41438da83f74e1206813.jpg',
};

// ─── CREW IMAGES ────────────────────────────────────────────

/** @type {Record<string, string>} Founding crew member portraits */
export const CREW_IMAGES = {
  'sim':    '67edff_sim_portrait.jpg',
  'arick':  '67edff_arick_portrait.jpg',
};

// ─── BRANDING ───────────────────────────────────────────────

/** @type {Record<string, string>} Logo and branding assets */
export const BRANDING = {
  'favicon':          '67edff_5fe3171449cc4697b3d72fda7fa5643c.jpg',
  'favicon-png':      '67edff_5fe3171449cc4697b3d72fda7fa5643c.png',
  'logo':             '67edff_221c4c6dac6149dcb2f2e1181cc85929.jpg',
  'logo-png':         '67edff_221c4c6dac6149dcb2f2e1181cc85929.png',
  'logo-svg-1':       'svg/wse-logo-1.svg',
  'logo-svg-2':       'svg/wse-logo-2.svg',
  'brand-mark':       '67edff_90aa060865ee4326985859fba4c19739.jpg',
  'brand-element-1':  '67edff_92817e49fd974f8da731343a960f695a.jpg',
  'brand-element-2':  '67edff_994d3acaf6284727a9144d86736aa3cc.jpg',
};
