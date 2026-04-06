<!--
  @component Nav
  Sticky navigation bar with logo, links, and mobile hamburger menu.
  Uses the existing CSS design system (nav, .logo, .nav-links, .menu-btn classes).
-->
<script>
  import { navigate } from '../lib/router.svelte.js';

  /** @type {{ active: string }} */
  let { active } = $props();

  const links = [
    ['home', 'Home'],
    ['about', 'About'],
    ['market', 'Market'],
    ['roster', 'Roster'],
    ['gallery', 'Gallery'],
    ['community', 'Community'],
    ['events', 'Events'],
    ['faq', 'FAQ'],
    ['admin', 'Admin'],
  ];

  let menuOpen = $state(false);

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<nav>
  <a href="#home" class="logo">WSE<span>.</span>WRLD</a>
  <ul class="nav-links" class:open={menuOpen}>
    {#each links as [path, label]}
      <li>
        <a
          href="#{path}"
          class:active={active === path || (active === '' && path === 'home')}
          onclick={closeMenu}
        >{label}</a>
      </li>
    {/each}
  </ul>
  <button class="menu-btn" aria-label="Menu" onclick={toggleMenu}>&#9776;</button>
</nav>
