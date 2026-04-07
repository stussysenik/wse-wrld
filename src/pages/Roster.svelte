<!--
  @component Roster
  Artist roster page with founding crew featured prominently, then full artist grid.
-->
<script>
  import { ARTISTS, CREW } from '../lib/data.js';
  import ArtistCard from '../components/ArtistCard.svelte';
</script>

<div class="hero" style="padding-bottom:2rem">
  <p class="tagline">The Family</p>
  <h1>WSE<br/><span class="accent">ROSTER</span></h1>
  <p>A collective of artists from diverse global backgrounds — Bangkok to Baltimore.</p>
</div>

<section class="section">
  <p class="section-title">Founding Crew</p>
  <h2>The Core</h2>
  <div class="crew-grid">
    {#each CREW as member}
      <div class="crew-card card">
        <img class="crew-img" src={member.img} alt={member.name} loading="lazy" />
        <div class="card-body">
          <h3>{member.name}</h3>
          <p class="crew-role">{member.role}</p>
          {#if member.location}
            <p class="crew-location">{member.location}</p>
          {/if}
          <p style="margin-top:0.75rem">{member.bio}</p>
          {#if member.skills}
            <div class="crew-skills">
              {#each member.skills as skill}
                <span class="crew-skill">{skill}</span>
              {/each}
            </div>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</section>

<hr class="divider" />

<section class="section">
  <p class="section-title">Artists</p>
  <h2>The Collective</h2>
  <div class="grid grid-4">
    {#each ARTISTS as artist}
      <ArtistCard {artist} />
    {/each}
  </div>
</section>

<style>
  .crew-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  .crew-card {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    cursor: default;
  }
  .crew-card:hover {
    transform: none;
  }
  .crew-img {
    width: 120px;
    height: 120px;
    object-fit: cover;
    border-radius: var(--radius) 0 0 var(--radius);
    flex-shrink: 0;
  }
  .crew-role {
    color: var(--accent3);
    font-weight: 600;
    font-size: 0.85rem;
  }
  .crew-location {
    color: var(--muted);
    font-size: 0.8rem;
    font-style: italic;
  }
  .crew-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-top: 0.75rem;
  }
  .crew-skill {
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    background: rgba(100, 123, 110, 0.12);
    color: var(--accent3);
  }
  @media (max-width: 500px) {
    .crew-card {
      flex-direction: column;
    }
    .crew-img {
      width: 100%;
      height: 200px;
      border-radius: var(--radius) var(--radius) 0 0;
    }
  }
</style>
