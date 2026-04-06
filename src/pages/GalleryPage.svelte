<!--
  @component GalleryPage
  Gallery page with hero and image grid from GALLERY_IMAGES.
-->
<script>
  import { GALLERY_IMAGES } from '../lib/data.js';
  import Gallery from '../components/Gallery.svelte';
</script>

<div class="hero" style="padding-bottom:2rem">
  <p class="tagline">Archive</p>
  <h1><span class="accent2">GALLERY</span></h1>
  <p>140+ images from shows, studios, and the streets of Brooklyn.</p>
</div>

<Gallery images={GALLERY_IMAGES} limit={40} />
