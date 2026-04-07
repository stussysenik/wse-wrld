<!--
  @component ShowDetail
  Individual art show detail page with hero image, description, gallery, and artist list.
  Route: #show/:slug
-->
<script>
  import { loadShow } from '../lib/stores.svelte.js';
  import Gallery from '../components/Gallery.svelte';

  /** @type {{ slug: string }} */
  let { slug } = $props();

  /** @type {import('../lib/data.js').Show | null} */
  let show = $state(null);
  let loading = $state(true);

  $effect(() => {
    loading = true;
    loadShow(slug).then(s => {
      show = s;
      loading = false;
    });
  });
</script>

{#if loading}
  <div class="section" style="text-align:center;padding:6rem 0">
    <p style="color:var(--muted)">Loading...</p>
  </div>
{:else if show}
  <div class="show-hero" style="background-image:url('{show.heroImage}')">
    <div class="show-hero-overlay">
      <span class="card-tag">{show.tag}</span>
      <h1>{show.title}</h1>
      <p class="show-date">{show.date}</p>
    </div>
  </div>

  <section class="section">
    <p class="section-title">About This Show</p>
    <p style="color:var(--muted);max-width:680px;line-height:1.7">{show.description}</p>
  </section>

  {#if show.artists.length > 0}
    <section class="section">
      <p class="section-title">Participating Artists</p>
      <div class="show-artists">
        {#each show.artists as artist}
          <span class="show-artist-pill">{artist}</span>
        {/each}
      </div>
    </section>
  {/if}

  {#if show.galleryImages.length > 0}
    <section class="section">
      <p class="section-title">Gallery</p>
      <h2>Photos from the show</h2>
      <Gallery images={show.galleryImages} />
    </section>
  {/if}

  <div class="section text-center">
    <a href="#archive" class="btn btn-outline">&larr; Back to Archive</a>
  </div>
{:else}
  <div class="section" style="text-align:center;padding:6rem 0">
    <h2>Show not found</h2>
    <p style="color:var(--muted);margin-top:1rem">The show "{slug}" doesn't exist.</p>
    <a href="#archive" class="btn btn-outline mt-2">&larr; Archive</a>
  </div>
{/if}

<style>
  .show-hero {
    width: calc(100% + 2.5rem);
    margin-left: -1.25rem;
    height: 400px;
    background-size: cover;
    background-position: center;
    position: relative;
  }
  .show-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(48,46,46,0.85) 0%, transparent 60%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 2rem 1.25rem;
  }
  .show-hero-overlay h1 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 6vw, 3.5rem);
    color: #FFF8E5;
    margin-top: 0.5rem;
  }
  .show-date {
    font-family: var(--mono);
    font-size: 0.9rem;
    color: rgba(255,248,229,0.7);
    letter-spacing: 2px;
    margin-top: 0.25rem;
  }
  .show-artists {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .show-artist-pill {
    padding: 0.4rem 1rem;
    font-size: 0.8rem;
    font-weight: 600;
    border: 1.5px solid var(--border);
    border-radius: 999px;
    color: var(--fg);
  }
</style>
