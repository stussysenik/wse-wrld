<!--
  @component Events
  Events page with hero and timeline of past shows.
-->
<script>
  import { EVENTS } from '../lib/data.js';
  import Timeline from '../components/Timeline.svelte';
</script>

<div class="hero" style="padding-bottom:2rem">
  <p class="tagline">Archive</p>
  <h1>SHOWS &amp;<br/><span class="accent">EVENTS</span></h1>
  <p>Every show rejects the white-wall gallery format. Multi-medium, anti-hierarchy, community-first.</p>
</div>

<Timeline events={EVENTS} />
