<!--
  @component ArtistCard
  Renders an artist card with avatar image (fallback to initial), name, role, and bio.
  Uses existing CSS design system (.card, .artist-card, .artist-avatar-img, .artist-avatar classes).
-->
<script>
  /** @type {{ artist: import('../lib/data.js').Artist }} */
  let { artist } = $props();

  let imgFailed = $state(false);

  /**
   * Handle image load error — show initial avatar fallback.
   */
  function handleImgError() {
    imgFailed = true;
  }
</script>

<div class="card artist-card">
  {#if !imgFailed}
    <img
      class="artist-avatar-img"
      src={artist.img}
      alt={artist.name}
      loading="lazy"
      onerror={handleImgError}
    />
  {/if}
  {#if imgFailed}
    <div class="artist-avatar">{artist.initial}</div>
  {/if}
  <div class="card-body">
    <h3>{artist.name}</h3>
    <span class="card-tag">{artist.role}</span>
    <p>{artist.bio}</p>
  </div>
</div>
