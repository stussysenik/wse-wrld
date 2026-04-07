<!--
  @component Archive
  Browse all past shows and monthly galleries, sorted newest-first.
  Route: #archive
-->
<script>
  import { loadShows, loadGalleryMonths } from '../lib/stores.svelte.js';

  /** @type {import('../lib/data.js').Show[]} */
  let shows = $state([]);
  /** @type {import('../lib/data.js').GalleryMonth[]} */
  let galleries = $state([]);
  let loading = $state(true);

  $effect(() => {
    Promise.all([loadShows(), loadGalleryMonths()]).then(([s, g]) => {
      shows = s;
      galleries = g;
      loading = false;
    });
  });
</script>

<div class="hero" style="padding:4rem 1rem 2rem">
  <p class="tagline">Archive</p>
  <h1><span class="accent">THE</span> ARCHIVE</h1>
  <p>Every show, every moment, every era.</p>
</div>

{#if loading}
  <div class="section text-center">
    <p style="color:var(--muted)">Loading...</p>
  </div>
{:else}
  <section class="section">
    <p class="section-title">Art Shows</p>
    <h2>Exhibitions & Events</h2>
    <div class="grid grid-2">
      {#each shows as show}
        <a href="#show/{show.slug}" class="card archive-card">
          <img class="card-img" src={show.heroImage} alt={show.title} loading="lazy" />
          <div class="card-body">
            <span class="card-tag">{show.tag}</span>
            <h3>{show.title}</h3>
            <p>{show.date}</p>
          </div>
        </a>
      {/each}
    </div>
  </section>

  {#if galleries.length > 0}
    <hr class="divider" />
    <section class="section">
      <p class="section-title">Monthly Galleries</p>
      <h2>Curated Collections</h2>
      <div class="grid grid-3">
        {#each galleries as gallery}
          <a href="#gallery-detail/{gallery.slug}" class="card">
            {#if gallery.images.length > 0}
              <img class="card-img" src={gallery.images[0]} alt={gallery.title} loading="lazy" />
            {/if}
            <div class="card-body">
              <h3>{gallery.title}</h3>
              <p>{gallery.month}/{gallery.year}</p>
            </div>
          </a>
        {/each}
      </div>
    </section>
  {/if}
{/if}

<style>
  .archive-card .card-img {
    aspect-ratio: 16/10;
  }
</style>
