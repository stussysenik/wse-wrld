<!--
  @component ProductCard
  Renders a single product as a clickable card with image, category tag, name, and price.
  Uses existing CSS design system (.card, .card-img, .card-body, .card-tag classes).
-->
<script>
  /** @type {{ product: import('../lib/data.js').Product }} */
  let { product } = $props();

  /**
   * Handle image load error by applying gradient fallback.
   * @param {Event} e
   */
  function handleImgError(e) {
    const img = /** @type {HTMLImageElement} */ (e.target);
    img.style.background = 'linear-gradient(135deg, #ff5c35, #7b61ff)';
    img.alt = product.name;
  }
</script>

<a href="#product?id={product.id}" class="card">
  <img
    class="card-img"
    src={product.img}
    alt={product.name}
    loading="lazy"
    onerror={handleImgError}
  />
  <div class="card-body">
    <span class="card-tag">{product.category}</span>
    <h3>{product.name}</h3>
    <p class="price">{product.price}</p>
  </div>
</a>
