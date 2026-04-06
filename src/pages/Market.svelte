<!--
  @component Market
  Market page with category filter pills and filtered product grid.
-->
<script>
  import { PRODUCTS, CATEGORIES } from '../lib/data.js';
  import { navigate, getParams } from '../lib/router.svelte.js';
  import ProductCard from '../components/ProductCard.svelte';

  let params = $derived(getParams());
  let activeCat = $derived(params.cat || 'all');
  let filtered = $derived(
    activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat)
  );
</script>

<div class="hero" style="padding:3rem 1rem 2rem">
  <p class="tagline">The Market</p>
  <h1>WHOLESOME ERA<br/><span class="accent">MARKET</span></h1>
  <p>Original art, premium prints, upcycled fashion, and wearable art. Every piece tells a story.</p>
</div>

<div class="categories">
  {#each CATEGORIES as cat}
    <button
      class="pill"
      class:active={cat.key === activeCat}
      onclick={() => navigate(`market?cat=${cat.key}`)}
    >{cat.label}</button>
  {/each}
</div>

<div class="grid grid-3">
  {#each filtered as product (product.id)}
    <ProductCard {product} />
  {/each}
</div>

{#if filtered.length === 0}
  <p class="text-center mt-2" style="color:var(--muted)">No products in this category yet.</p>
{/if}
