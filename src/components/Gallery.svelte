<!--
  @component Gallery
  Grid of images with lazy loading, error handling, and count display.
  Uses existing CSS design system (.grid, .grid-3, .card, .card-img classes).
-->
<script>
  import { asset } from '../lib/assets.js';

  /** @type {{ images: string[], limit?: number }} */
  let { images, limit = 40 } = $props();

  let visibleImages = $derived(images.slice(0, limit));
  let hiddenSet = $state(/** @type {Set<number>} */ (new Set()));

  /**
   * Handle image error by hiding the broken card.
   * @param {number} index
   */
  function handleImgError(index) {
    hiddenSet = new Set([...hiddenSet, index]);
  }

  let visibleCount = $derived(visibleImages.length - hiddenSet.size);
</script>

<div class="grid grid-3">
  {#each visibleImages as img, i}
    {#if !hiddenSet.has(i)}
      <div class="card">
        <img
          class="card-img"
          src={asset(img)}
          alt="WSE Gallery {i + 1}"
          loading="lazy"
          onerror={() => handleImgError(i)}
        />
      </div>
    {/if}
  {/each}
</div>
<div class="text-center mt-2 mb-2">
  <p style="color:var(--muted)">Showing {visibleCount} of {images.length} images</p>
</div>
