<script>
  import { afterNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import logo from "#lib/assets/foundtech-logo.svg";
  import { MAIN_LINKS } from "#lib/site.js";

  let open = $state(false);
  /** @type {HTMLElement} */
  let header;
  /** @type {HTMLButtonElement} */
  let menuButton;

  afterNavigate(() => {
    open = false;
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== "Escape" || !open) return;
    open = false;
    menuButton.focus();
  }

  /** Tapping the page, or tabbing on to it, closes the menu. @param {EventTarget | null} target */
  function closeIfOutside(target) {
    if (open && target instanceof Node && !header.contains(target)) open = false;
  }

  /** @param {string} href */
  const isCurrent = (href) => page.url.pathname === href;
  /** @param {string} href */
  const isInside = (href) => page.url.pathname.startsWith(href);
</script>

<svelte:window {onkeydown} onclick={({ target }) => closeIfOutside(target)} />

<header bind:this={header} onfocusout={({ relatedTarget }) => closeIfOutside(relatedTarget)}>
  <a class="logo" href="/">
    <img src={logo} alt="Foundational Technologies, home" width="250" height="50" />
  </a>

  {#if !isCurrent("/contact")}
    <a class="button quick" href="/contact">Contact us</a>
  {/if}
  <button
    bind:this={menuButton}
    type="button"
    class={["menu-button", { open }]}
    aria-expanded={open}
    aria-controls="site-menu"
    onclick={() => (open = !open)}
  >
    <span class="visually-hidden">Menu</span>
    <span class="bar"></span>
    <span class="bar"></span>
    <span class="bar"></span>
  </button>

  <nav id="site-menu" class={{ open }} aria-label="Main">
    <ul>
      {#each MAIN_LINKS as { href, label } (href)}
        <li>
          <a {href} class={{ inside: isInside(href) }} aria-current={isCurrent(href) ? "page" : undefined}>
            {label}
          </a>
        </li>
      {/each}
      <li><a class="button" href="/contact" aria-current={isCurrent("/contact") ? "page" : undefined}>Contact us</a></li>
    </ul>
  </nav>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    container-type: inline-size;
    height: var(--header);
    padding-inline: var(--gutter);
    background: white;
    border-bottom: 1px solid var(--line);
  }

  .logo {
    min-width: 0;
    line-height: 0;
  }

  .logo img {
    width: clamp(10.5rem, 40vw, 13.5rem);
  }

  ul {
    display: flex;
    align-items: center;
    gap: clamp(0.25rem, 1.5vw, 1.25rem);
    list-style: none;
  }

  li a:not(.button) {
    display: block;
    padding: 0.625rem 0.75rem;
    border-bottom: 3px solid transparent;
    color: var(--blue-dark);
    font-weight: 500;
    text-decoration: none;
  }

  li a:not(.button):hover {
    border-color: var(--lightblue);
  }

  li a.inside:not(.button) {
    border-color: var(--green);
  }

  .quick {
    display: none;
    flex-shrink: 0;
    min-height: 2.75rem;
    margin-left: auto;
    padding: 0.5rem 0.75rem;
    font-size: 1rem;
  }

  .menu-button {
    display: none;
    flex-shrink: 0;
    width: 2.75rem;
    height: 2.75rem;
    margin-right: -0.5rem;
    padding: 0.625rem 0.5rem;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .bar {
    display: block;
    height: 3px;
    margin-block: 5px;
    border-radius: 2px;
    background: var(--blue);
    transition:
      transform 0.2s ease,
      opacity 0.2s ease;
  }

  @media (forced-colors: active) {
    .bar {
      background: ButtonText;
    }
  }

  .open .bar:nth-of-type(2) {
    transform: translateY(8px) rotate(45deg);
  }

  .open .bar:nth-of-type(3) {
    opacity: 0;
  }

  .open .bar:nth-of-type(4) {
    transform: translateY(-8px) rotate(-45deg);
  }

  @media (max-width: 53.99rem) {
    /* Only where it fits beside the logo: not on the narrowest phones, nor with very large text. */
    @container (min-width: 20rem) {
      .quick {
        display: inline-flex;
      }
    }

    .menu-button {
      display: block;
    }

    nav {
      position: absolute;
      inset: var(--header) 0 auto;
      display: none;
      max-height: calc(100dvh - var(--header));
      overflow-y: auto;
      padding: 0.5rem var(--gutter) 1.5rem;
      background: white;
      box-shadow: var(--shadow);
    }

    nav.open {
      display: block;
    }

    ul {
      flex-direction: column;
      align-items: stretch;
    }

    li a:not(.button) {
      padding: 0.875rem 0.25rem;
      border-bottom: 1px solid var(--line);
      font-size: 1.125rem;
    }

    li a.button {
      width: 100%;
      margin-top: 1rem;
    }
  }

  /* Without JavaScript the button can't open anything, so the menu is simply there, below the logo. */
  @media (max-width: 53.99rem) and (scripting: none) {
    header {
      position: static;
      flex-wrap: wrap;
      height: auto;
      padding-block: 0.75rem;
    }

    .menu-button,
    .quick {
      display: none;
    }

    nav {
      position: static;
      display: block;
      width: 100%;
      max-height: none;
      padding: 0;
      box-shadow: none;
    }
  }
</style>
