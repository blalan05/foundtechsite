<script>
  import { afterNavigate } from "$app/navigation";
  import { onMount } from "svelte";
  import "../app.css";
  import font from "#lib/assets/fonts/space-grotesk.woff2";
  import { countPage, startAnalytics, track } from "#lib/analytics.js";
  import Footer from "#lib/Footer.svelte";
  import Header from "#lib/Header.svelte";

  let { children } = $props();

  onMount(startAnalytics);
  afterNavigate(countPage);

  /** Google counts clicks to other sites by itself, but not on an email address. @param {MouseEvent} event */
  function onclick({ target }) {
    if (target instanceof Element && target.closest('a[href^="mailto:"]')) track("email_click");
  }
</script>

<svelte:head>
  <link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<svelte:document {onclick} />

<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main" tabindex="-1">
  {@render children()}
</main>
<Footer />

<style>
  .skip {
    position: absolute;
    left: 1rem;
    top: -5rem;
    z-index: 20;
    padding: 0.75rem 1.25rem;
    color: white;
    background: var(--blue-dark);
  }

  .skip:focus {
    top: 0.5rem;
  }

  main {
    outline: none;
  }
</style>
