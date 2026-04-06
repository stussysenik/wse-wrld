<!--
  @component Faq
  FAQ page with collapsible items and contact section.
-->
<script>
  import { FAQS } from '../lib/data.js';
  import FaqItem from '../components/FaqItem.svelte';
</script>

<div class="hero" style="padding-bottom:2rem">
  <p class="tagline">Questions</p>
  <h1><span class="accent3" style="color:var(--accent3)">FAQ</span></h1>
</div>

<div style="max-width:680px">
  {#each FAQS as faq}
    <FaqItem question={faq.q} answer={faq.a} />
  {/each}
</div>

<hr class="divider" />

<section class="section" style="max-width:680px">
  <h2>Still have questions?</h2>
  <p style="color:var(--muted);margin-bottom:1rem">
    Reach out to us directly &mdash; we're real people, not a help desk.
  </p>
  <a href="mailto:wholesomeera.us@gmail.com" class="btn btn-primary">Email Us</a>
  <a href="https://www.instagram.com/wsecrew/" target="_blank" rel="noopener" class="btn btn-outline" style="margin-left:0.5rem">
    DM on Instagram
  </a>
</section>
