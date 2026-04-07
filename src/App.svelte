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
  import Archive from './pages/Archive.svelte';
  import ShowDetail from './pages/ShowDetail.svelte';
  import GalleryDetail from './pages/GalleryDetail.svelte';
  import StorePolicy from './pages/StorePolicy.svelte';
  import ShippingReturns from './pages/ShippingReturns.svelte';
  import Production from './pages/Production.svelte';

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
    'archive': Archive,
    'store-policy': StorePolicy,
    'shipping-returns': ShippingReturns,
    'production': Production,
  };

  let path = $derived(getPath());
  let params = $derived(getParams());

  /**
   * Resolve the page component for the current route.
   * Handles parameterized routes like show/:slug and gallery-detail/:slug.
   */
  let routeBase = $derived(path.split('/')[0]);
  let routeSlug = $derived(path.split('/')[1] || '');

  let PageComponent = $derived(
    routeBase === 'show' ? ShowDetail :
    routeBase === 'gallery-detail' ? GalleryDetail :
    pageMap[path] || Home
  );

  let pageProps = $derived(
    routeBase === 'show' ? { slug: routeSlug } :
    routeBase === 'gallery-detail' ? { slug: routeSlug } :
    path === 'product' ? { params } :
    {}
  );

  // Scroll to top on route change
  $effect(() => {
    void path;
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  });
</script>

<Nav active={routeBase} />
<main class="page-enter" key={path}>
  {#key path + JSON.stringify(params)}
    <PageComponent {...pageProps} />
  {/key}
</main>
<Footer />
