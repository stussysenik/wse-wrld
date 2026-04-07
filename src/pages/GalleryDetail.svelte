<!--
  @component GalleryDetail
  Monthly gallery detail page showing curated images for a specific month.
  Route: #gallery-detail/:slug
-->
<script>
  import { loadGalleryMonth } from '../lib/stores.svelte.js';
  import Gallery from '../components/Gallery.svelte';

  /** @type {{ slug: string }} */
  let { slug } = $props();

  /** @type {import('../lib/data.js').GalleryMonth | null} */
  let gallery = $state(null);
  let loading = $state(true);

  $effect(() => {
    loading = true;
    loadGalleryMonth(slug).then(g => {
      gallery = g;
      loading = false;
    });
  });
</script>

{#if loading}
  <div class="section" style="text-align:center;padding:6rem 0">
    <p style="color:var(--muted)">Loading...</p>
  </div>
{:else if gallery}
  <section class="section">
    <p class="section-title">Monthly Gallery</p>
    <h2>{gallery.title}</h2>
    <Gallery images={gallery.images} />
  </section>

  <div class="section text-center">
    <a href="#archive" class="btn btn-outline">&larr; Back to Archive</a>
  </div>
{:else}
  <div class="section" style="text-align:center;padding:6rem 0">
    <h2>Gallery not found</h2>
    <a href="#archive" class="btn btn-outline mt-2">&larr; Archive</a>
  </div>
{/if}
