<!--
  @component App
  Root component — renders Nav, dynamic page based on hash route, and Footer.
  Uses Svelte 5 runes for reactive routing.
-->
<script>
  import './app.css';
  import { getPath, getParams } from './lib/router.svelte.js';
  import Nav from './components/Nav.svelte';
  import Footer from './components/Footer.svelte';
  import Home from './pages/Home.svelte';
  import About from './pages/About.svelte';
  import Market from './pages/Market.svelte';
  import Product from './pages/Product.svelte';
  import Roster from './pages/Roster.svelte';
  import GalleryPage from './pages/GalleryPage.svelte';
  import Community from './pages/Community.svelte';
  import Events from './pages/Events.svelte';
  import Faq from './pages/Faq.svelte';
  import Admin from './pages/Admin.svelte';

  /** @type {Record<string, typeof Home>} */
  const pageMap = {
    '': Home,
    'home': Home,
    'about': About,
    'market': Market,
    'product': Product,
    'roster': Roster,
    'gallery': GalleryPage,
    'community': Community,
    'events': Events,
    'faq': Faq,
    'admin': Admin,
  };

  let path = $derived(getPath());
  let params = $derived(getParams());
  let PageComponent = $derived(pageMap[path] || Home);

  // Scroll to top on route change
  $effect(() => {
    // Access path to create dependency
    void path;
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  });
</script>

<Nav active={path} />
<main class="page-enter" key={path}>
  {#key path + JSON.stringify(params)}
    {#if path === 'product'}
      <PageComponent {params} />
    {:else}
      <PageComponent />
    {/if}
  {/key}
</main>
<Footer />
