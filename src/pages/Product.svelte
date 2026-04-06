<!--
  @component Product
  Product detail page with image, info, buy link, and related products.
-->
<script>
  import { PRODUCTS } from '../lib/data.js';
  import ProductCard from '../components/ProductCard.svelte';

  /** @type {{ params: Record<string, string> }} */
  let { params } = $props();

  let product = $derived(PRODUCTS.find(p => p.id === params?.id));
  let related = $derived(
    product
      ? PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)
      : []
  );

  /**
   * Handle image load error by applying gradient fallback.
   * @param {Event} e
   */
  function handleImgError(e) {
    const img = /** @type {HTMLImageElement} */ (e.target);
    img.style.background = 'linear-gradient(135deg, #ff5c35, #7b61ff)';
    if (product) img.alt = product.name;
  }
</script>

{#if product}
  <div class="product-detail">
    <img
      class="card-img"
      src={product.img}
      alt={product.name}
      onerror={handleImgError}
    />
    <div class="product-info">
      <span class="card-tag">{product.category}</span>
      <h1>{product.name}</h1>
      <p class="price">{product.price}</p>
      <p>{product.desc}</p>
      <a
        href="https://www.wse.world/product-page/{product.id}"
        target="_blank"
        rel="noopener"
        class="btn btn-primary"
      >Buy on WSE.world &rarr;</a>
      <a href="#market" class="btn btn-outline" style="margin-left:0.5rem">&larr; Market</a>
    </div>
  </div>

  {#if related.length > 0}
    <hr class="divider" />
    <section class="section">
      <p class="section-title">More {product.category}</p>
      <div class="grid grid-3">
        {#each related as relProduct (relProduct.id)}
          <ProductCard product={relProduct} />
        {/each}
      </div>
    </section>
  {/if}
{:else}
  <div class="hero">
    <h1>Product not found</h1>
    <a href="#market" class="btn btn-outline mt-2">&larr; Back to Market</a>
  </div>
{/if}
