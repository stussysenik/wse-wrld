<!--
  @component Roster
  Artist roster page with hero and grid of artist cards.
-->
<script>
  import { ARTISTS } from '../lib/data.js';
  import ArtistCard from '../components/ArtistCard.svelte';
</script>

<div class="hero" style="padding-bottom:2rem">
  <p class="tagline">The Family</p>
  <h1>WSE<br/><span class="accent">ROSTER</span></h1>
  <p>A collective of artists from diverse global backgrounds, united in Brooklyn.</p>
</div>

<div class="grid grid-4">
  {#each ARTISTS as artist}
    <ArtistCard {artist} />
  {/each}
</div>
