/**
 * @fileoverview WSE WRLD — Data module.
 * All static data arrays extracted from the vanilla SPA.
 * "No clout. No hierarchy. Only Art."
 *
 * @module lib/data
 */

import { asset, PRODUCT_IMAGES, ARTIST_IMAGES, GALLERY_IMAGES, SHOW_IMAGES, CREW_IMAGES } from './assets.js';

// ─── TYPEDEFS ──────────────────────────────────────────────

/** @typedef {{ id: string, name: string, category: string, price: string, img: string, desc: string }} Product */
/** @typedef {{ name: string, initial: string, role: string, bio: string, img: string, location?: string, skills?: string[] }} Artist */
/** @typedef {{ title: string, date: string, desc: string, tag: string }} Event */
/** @typedef {{ q: string, a: string }} FAQ */
/** @typedef {{ key: string, label: string }} Category */
/** @typedef {{ slug: string, title: string, date: string, description: string, tag: string, heroImage: string, galleryImages: string[], artists: string[] }} Show */
/** @typedef {{ slug: string, title: string, month: number, year: number, images: string[] }} GalleryMonth */

// ─── PRODUCTS ──────────────────────────────────────────────

/** @type {Product[]} */
export const PRODUCTS = [
  { id: 'from-hart-st', name: 'From Hart St', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['from-hart-st']), desc: 'Premium art print capturing the spirit of Hart Street, Brooklyn. Museum-quality paper, archival inks.' },
  { id: 'masking', name: 'Masking', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['masking']), desc: 'Exploration of identity and concealment through bold color and form.' },
  { id: 'home-no-8', name: 'Home No.8', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['home-no-8']), desc: 'Part of the Home series — finding belonging in unfamiliar places.' },
  { id: 'love-akki', name: 'Love Akki', category: 'originals', price: '$250', img: asset(PRODUCT_IMAGES['love-akki']), desc: 'Original one-of-one piece. Mixed media on canvas, signed by the artist.' },
  { id: 'escape', name: 'Escape?', category: 'originals', price: '$300', img: asset(PRODUCT_IMAGES['escape']), desc: 'Original artwork questioning the boundaries we build around ourselves.' },
  { id: 'blue-boogie', name: 'Blue Boogie', category: 'originals', price: '$275', img: asset(PRODUCT_IMAGES['blue-boogie']), desc: 'Vibrant original celebrating movement, rhythm, and the Brooklyn night.' },
  { id: 'ephemeral', name: 'Ephemeral', category: 'originals', price: '$320', img: asset(PRODUCT_IMAGES['ephemeral']), desc: 'Capturing the fleeting nature of creative moments. One-of-one original.' },
  { id: 'upcycled-pants', name: 'WSE Upcycled Pants', category: 'upcycled', price: '$85', img: asset(PRODUCT_IMAGES['upcycled-pants']), desc: 'Hand-reworked pants with custom WSE detailing. Each pair is unique.' },
  { id: 'upcycled-jeans', name: 'WSE Upcycled Jeans', category: 'upcycled', price: '$90', img: asset(PRODUCT_IMAGES['upcycled-jeans']), desc: 'Sustainably upcycled denim with hand-painted accents and patchwork.' },
  { id: 'upcycled-sweater', name: 'WSE Upcycled Sweater', category: 'upcycled', price: '$95', img: asset(PRODUCT_IMAGES['upcycled-sweater']), desc: 'Nike Tech sweater reworked with WSE branding. Truly one-of-one.' },
  { id: 'tie-dye-1', name: 'MLSC Tie-Dye Shirt', category: 'tie-dye', price: '$55', img: asset(PRODUCT_IMAGES['tie-dye-1']), desc: 'Hand-dyed with love. Each shirt is a unique piece of wearable art.' },
  { id: 'tie-dye-2', name: 'MLSC Tie-Dye Crop', category: 'tie-dye', price: '$50', img: asset(PRODUCT_IMAGES['tie-dye-2']), desc: 'Cropped tie-dye top. No two are ever the same — 1 of 1.' },
  { id: 'wse-jersey', name: 'WSE Jersey', category: 'capsules', price: '$65', img: asset(PRODUCT_IMAGES['wse-jersey']), desc: 'Official WSE crew jersey. Rep the collective.' },
  { id: 'wse-gloves', name: 'WSE Gloves', category: 'capsules', price: '$30', img: asset(PRODUCT_IMAGES['wse-gloves']), desc: 'Custom WSE gloves for the coldest Brooklyn winters.' },
  { id: 'gretnss-hats', name: 'GRETNSS Hats', category: 'capsules', price: '$35', img: asset(PRODUCT_IMAGES['gretnss-hats']), desc: 'Structured cap with embroidered WSE motif. Adjustable fit.' },
  { id: 'xuanwu', name: 'Xuanwu', category: 'originals', price: '$400', img: asset(PRODUCT_IMAGES['xuanwu']), desc: 'Large-scale original inspired by the Black Tortoise of Chinese mythology.' },
  { id: 'comets', name: 'Comets', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['comets']), desc: 'Celestial print — streaks of light across a deep indigo field.' },
  { id: 'mountain-view', name: 'Mountain View I', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['mountain-view']), desc: 'Serene landscape print from the Mountain View series.' },
  { id: 'farewell', name: 'Farewell', category: 'originals', price: '$350', img: asset(PRODUCT_IMAGES['farewell']), desc: 'A meditation on departure and new beginnings. Original on canvas.' },
  { id: 'theias-wings', name: "Theia's Wings", category: 'originals', price: '$380', img: asset(PRODUCT_IMAGES['theias-wings']), desc: 'Named for the Greek Titan of sight — original exploring divine vision.' },
  { id: 'droplet', name: 'Droplet I', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['droplet']), desc: 'Minimalist print — the moment before impact, frozen in color.' },
  { id: 'bag-policy', name: 'Bag Policy', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['bag-policy']), desc: 'Bold graphic print with street-level Brooklyn energy.' },
  { id: '21-hours', name: '21 Hours Wishes Print', category: 'prints', price: '$45', img: asset(PRODUCT_IMAGES['21-hours']), desc: 'Commemorative print from the 21 Hours Wishes exhibition.' },
  { id: 'jia', name: 'Jia', category: 'originals', price: '$280', img: asset(PRODUCT_IMAGES['jia']), desc: 'Original work exploring the concept of home (\u5BB6) across cultures.' },
  { id: 'cact-h2o', name: 'CACT H2O / CACT FYE', category: 'originals', price: '$290', img: asset(PRODUCT_IMAGES['cact-h2o']), desc: 'Diptych exploring elemental contrast — water and fire, calm and chaos.' },
  { id: 'unititled', name: 'Unititled', category: 'originals', price: '$260', img: asset(PRODUCT_IMAGES['unititled']), desc: 'Intentionally untitled — the meaning is yours to find.' },
  { id: 'laoquans-death', name: "Laoquan's Death", category: 'originals', price: '$450', img: asset(PRODUCT_IMAGES['laoquans-death']), desc: 'Powerful narrative piece rooted in Chinese folklore and personal history.' },
];

// ─── ARTISTS ───────────────────────────────────────────────

/** @type {Artist[]} */
export const ARTISTS = [
  { name: 'Prince Palace', initial: 'PP', role: 'Founder & Curator', bio: 'Visionary behind Wholesome Era. Curated Sunnier Days Ahead with 50 artists in 21 days.', img: asset(ARTIST_IMAGES['prince-palace']) },
  { name: 'Love Akki', initial: 'LA', role: 'Visual Artist', bio: 'Mixed-media artist exploring love, identity, and cultural heritage.', img: asset(ARTIST_IMAGES['love-akki']) },
  { name: 'Jia', initial: 'J', role: 'Painter', bio: 'Cross-cultural narratives on canvas. Bridging east and west through art.', img: asset(ARTIST_IMAGES['jia']) },
  { name: 'Theia', initial: 'T', role: 'Multimedia Artist', bio: 'Named for the Titan of sight — work explores divine vision and light.', img: asset(ARTIST_IMAGES['theia']) },
  { name: 'GRETNSS', initial: 'G', role: 'Designer & Artist', bio: 'Fashion-forward design meets fine art. Creator of WSE capsule accessories.', img: asset(ARTIST_IMAGES['gretnss']) },
  { name: 'MLSC', initial: 'M', role: 'Textile Artist', bio: 'Master of tie-dye and hand-dyed textiles. Each piece truly 1-of-1.', img: asset(ARTIST_IMAGES['mlsc']) },
  { name: 'Hart St', initial: 'HS', role: 'Printmaker', bio: 'Brooklyn street energy captured in premium art prints.', img: asset(ARTIST_IMAGES['hart-st']) },
  { name: 'Ephemeral', initial: 'E', role: 'Visual Artist', bio: 'Capturing fleeting moments before they disappear into memory.', img: asset(ARTIST_IMAGES['ephemeral']) },
];

// ─── EVENTS ────────────────────────────────────────────────

/** @type {Event[]} */
export const EVENTS = [
  { title: 'SUNNIER DAYS AHEAD', date: '2025', desc: 'The most meaningful show — 50 artists curated by Prince Palace in just 21 days. Art pieces arrived day-of. Pure creative spontaneity.', tag: 'Exhibition' },
  { title: 'WE3 ART SHOW', date: '2024', desc: 'Third edition of the Wholesome Era group show. Multi-medium, anti-white-wall, community-first.', tag: 'Exhibition' },
  { title: 'ART INTELLEGIENCE', date: '2024', desc: 'Show series examining the intersection of art and intelligence — human creativity in the age of AI.', tag: 'Series' },
  { title: 'WHOLESOME HOLIDAYZ', date: '2023', desc: 'Seasonal celebration bringing the crew together. Art, music, and community for the holidays.', tag: 'Event' },
  { title: 'WE2', date: '2023', desc: 'Second edition. Growing the family. More artists, more mediums, same anti-hierarchy energy.', tag: 'Exhibition' },
  { title: '21 HOURS WISHES', date: '2023', desc: 'A marathon creative session — 21 hours of non-stop art-making, wishing, and building.', tag: 'Project' },
  { title: 'WHOLESOME ERA 1', date: '2022', desc: 'Where it all began. The first unconventional group art show, rejecting the white-wall gallery format forever.', tag: 'Exhibition' },
];

// ─── FAQS ──────────────────────────────────────────────────

/** @type {FAQ[]} */
export const FAQS = [
  { q: 'What is Wholesome Era?', a: 'A Brooklyn-based creative collective — a family of artists from diverse global backgrounds united by one belief: No clout. No hierarchy. Only Art.' },
  { q: 'How are art prints made?', a: 'Premium archival prints on museum-quality paper with pigment-based inks. Each print is inspected and signed by the artist.' },
  { q: 'What does "upcycled" mean?', a: 'We take pre-existing garments and rework them by hand with custom WSE detailing, painting, and patchwork. Sustainable fashion that\'s truly one-of-one.' },
  { q: 'Do you ship internationally?', a: 'Yes! We ship worldwide. Shipping times vary by location. See our shipping page for full details and rates.' },
  { q: 'Can I return an item?', a: 'Original artworks and 1-of-1 pieces are final sale. Prints and apparel can be returned within 14 days unworn/undamaged. See our store policy for details.' },
  { q: 'How can I join the collective?', a: 'Wholesome Era is a family, not a company. We grow organically through genuine creative connection. Come to a show, make art, be part of the conversation.' },
  { q: 'Do you take commissions?', a: 'Individual artists may take commissions. Reach out via Instagram @wsecrew or email wholesomeera.us@gmail.com to inquire.' },
];

// ─── FOUNDING CREW ────────────────────────────────────────

/** @type {Artist[]} Founding crew members featured prominently on the roster */
export const CREW = [
  { name: 'SIM', initial: 'S', role: 'Creative Director & Founder', bio: 'Visionary founder of Wholesome Era. Based in Bangkok, Thailand. Specializes in illustration, fine art, and graphic design.', img: asset(CREW_IMAGES['sim']), location: 'Bangkok, Thailand', skills: ['Illustration', 'Fine Art', 'Graphic Design'] },
  { name: 'ARICK', initial: 'A', role: 'Garment Constructor & Creative Marketing', bio: 'Garment constructor and creative marketer based in Baltimore, Maryland. Specializes in screen printing, garment construction, and digital marketing.', img: asset(CREW_IMAGES['arick']), location: 'Baltimore, Maryland', skills: ['Screen Printing', 'Garment Construction', 'Digital Marketing'] },
];

// ─── SHOWS ────────────────────────────────────────────────

/** @type {Show[]} */
export const SHOWS = [
  { slug: 'sunnier-days-ahead', title: 'SUNNIER DAYS AHEAD', date: '2025', description: 'The most meaningful show — 50 artists curated by Prince Palace in just 21 days. Art pieces arrived day-of. Pure creative spontaneity.', tag: 'Exhibition', heroImage: asset(SHOW_IMAGES['sunnier-days-ahead']), galleryImages: GALLERY_IMAGES.slice(0, 8).map(img => asset(img)), artists: ['Prince Palace', 'Love Akki', 'Jia', 'Theia', 'GRETNSS', 'MLSC'] },
  { slug: 'we3-art-show', title: 'WE3 ART SHOW', date: '2024', description: 'Third edition of the Wholesome Era group show. Multi-medium, anti-white-wall, community-first.', tag: 'Exhibition', heroImage: asset(SHOW_IMAGES['we3-art-show']), galleryImages: GALLERY_IMAGES.slice(8, 16).map(img => asset(img)), artists: ['Prince Palace', 'Love Akki', 'Jia', 'Ephemeral', 'Hart St'] },
  { slug: 'art-intelligence', title: 'ART INTELLEGIENCE', date: '2024', description: 'Show series examining the intersection of art and intelligence — human creativity in the age of AI.', tag: 'Series', heroImage: asset(SHOW_IMAGES['art-intelligence']), galleryImages: GALLERY_IMAGES.slice(16, 22).map(img => asset(img)), artists: ['Prince Palace', 'Theia', 'GRETNSS'] },
  { slug: 'wholesome-holidayz', title: 'WHOLESOME HOLIDAYZ', date: '2023', description: 'Seasonal celebration bringing the crew together. Art, music, and community for the holidays.', tag: 'Event', heroImage: asset(SHOW_IMAGES['wholesome-holidayz']), galleryImages: GALLERY_IMAGES.slice(22, 28).map(img => asset(img)), artists: ['Prince Palace', 'Love Akki', 'MLSC', 'Hart St'] },
  { slug: 'we2', title: 'WE2', date: '2023', description: 'Second edition. Growing the family. More artists, more mediums, same anti-hierarchy energy.', tag: 'Exhibition', heroImage: asset(SHOW_IMAGES['we2']), galleryImages: GALLERY_IMAGES.slice(28, 36).map(img => asset(img)), artists: ['Prince Palace', 'Love Akki', 'Jia', 'Theia'] },
  { slug: '21-hours-wishes', title: '21 HOURS WISHES', date: '2023', description: 'A marathon creative session — 21 hours of non-stop art-making, wishing, and building.', tag: 'Project', heroImage: asset(SHOW_IMAGES['21-hours-wishes']), galleryImages: GALLERY_IMAGES.slice(36, 42).map(img => asset(img)), artists: ['Prince Palace', 'Ephemeral'] },
  { slug: 'wholesome-era', title: 'WHOLESOME ERA 1', date: '2022', description: 'Where it all began. The first unconventional group art show, rejecting the white-wall gallery format forever.', tag: 'Exhibition', heroImage: asset(SHOW_IMAGES['wholesome-era']), galleryImages: GALLERY_IMAGES.slice(42, 50).map(img => asset(img)), artists: ['Prince Palace', 'Love Akki', 'Jia'] },
];

// ─── MONTHLY GALLERIES ────────────────────────────────────

/** @type {GalleryMonth[]} */
export const GALLERY_MONTHS = [
  { slug: 'february-2025', title: 'Monthly Gallery 2-10/2025', month: 2, year: 2025, images: GALLERY_IMAGES.slice(50, 60).map(img => asset(img)) },
  { slug: 'january-2025', title: 'Monthly Gallery 1/2025', month: 1, year: 2025, images: GALLERY_IMAGES.slice(60, 70).map(img => asset(img)) },
];

// ─── CATEGORIES ────────────────────────────────────────────

/** @type {Category[]} */
export const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'prints', label: 'Art Prints' },
  { key: 'originals', label: 'Originals' },
  { key: 'tie-dye', label: 'Tie-Dye' },
  { key: 'upcycled', label: 'Upcycled' },
  { key: 'capsules', label: 'Capsules' },
];

// Re-export gallery images for convenience
export { GALLERY_IMAGES } from './assets.js';
