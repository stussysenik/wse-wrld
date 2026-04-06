<!--
  @component Home
  Landing page with hero, marquee, stats, featured products, and Sunnier Days section.
-->
<script>
  import { PRODUCTS } from '../lib/data.js';
  import ProductCard from '../components/ProductCard.svelte';
  import Marquee from '../components/Marquee.svelte';

  const featured = PRODUCTS.slice(0, 6);
</script>

<div class="hero">
  <p class="tagline">Brooklyn Art Collective</p>
  <h1><span class="accent">WHOLESOME</span><br/>ERA</h1>
  <p>Redefine artistic expression through the best conversations we have.</p>
  <div class="flex-center">
    <a href="#market" class="btn btn-primary">Shop the Market</a>
    <a href="#about" class="btn btn-outline">Our Story</a>
  </div>
</div>

<Marquee />

<section class="section">
  <p class="section-title">The Collective</p>
  <h2>A family of creatives from Brooklyn and beyond</h2>
  <div class="stats">
    <div class="stat"><div class="stat-num">50+</div><div class="stat-label">Artists</div></div>
    <div class="stat"><div class="stat-num">7</div><div class="stat-label">Shows</div></div>
    <div class="stat"><div class="stat-num">27</div><div class="stat-label">Artworks</div></div>
    <div class="stat"><div class="stat-num">1</div><div class="stat-label">Mission</div></div>
  </div>
</section>

<hr class="divider" />

<section class="section">
  <p class="section-title">Featured Works</p>
  <h2>From the Market</h2>
  <div class="grid grid-3">
    {#each featured as product}
      <ProductCard {product} />
    {/each}
  </div>
  <div class="text-center mt-2">
    <a href="#market" class="btn btn-outline">View All &rarr;</a>
  </div>
</section>

<hr class="divider" />

<section class="section">
  <p class="section-title">Latest Show</p>
  <h2>SUNNIER DAYS AHEAD</h2>
  <p style="color:var(--muted);max-width:600px;line-height:1.7">
    50 artists. 21 days to organize. Art pieces arriving day-of.
    Curated by Prince Palace, this was the most meaningful show &mdash;
    pure creative spontaneity, no pretense, just art finding its way.
  </p>
  <div class="mt-2">
    <a href="#events" class="btn btn-outline">All Events &rarr;</a>
  </div>
</section>
