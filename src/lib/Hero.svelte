<script>
  /**
   * @type {{
   *   title: import('svelte').Snippet,
   *   lead: string | import('svelte').Snippet,
   *   parent?: { href: string, label: string },
   *   children?: import('svelte').Snippet,
   *   backdrop?: import('svelte').Snippet,
   * }}
   */
  let { title, lead, parent, children, backdrop } = $props();
</script>

<section class={["hero", { tall: backdrop }]}>
  {#if backdrop}
    {@render backdrop()}
  {:else}
    <div class="dots" aria-hidden="true"></div>
  {/if}
  <div class="container content">
    {#if parent}
      <a class="parent" href={parent.href}>{parent.label}</a>
    {/if}
    <h1>{@render title()}</h1>
    <p class="lead">
      {#if typeof lead === "string"}{lead}{:else}{@render lead()}{/if}
    </p>
    {#if children}
      <div class="actions">{@render children()}</div>
    {/if}
  </div>
</section>

<style>
  .hero {
    position: relative;
    display: grid;
    align-items: center;
    padding-block: clamp(3.5rem, 9vw, 6.5rem);
    overflow: hidden;
    background: linear-gradient(white, var(--lightblue) 55%, white);
  }

  .hero.tall {
    min-height: min(44rem, calc(100svh - var(--header)));
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    text-align: center;
  }

  .parent {
    color: var(--blue-dark);
    font-weight: 500;
  }

  .parent::before {
    content: "\2039\a0";
  }

  /* The link blue is too faint on this background. */
  .lead :global(a) {
    color: var(--blue-dark);
  }

  h1 {
    max-width: 52rem;
  }

  .actions {
    justify-content: center;
    margin-top: 0.5rem;
  }

  .dots {
    position: absolute;
    inset: 0;
    background: var(--blue);
    opacity: 0.16;
    mask:
      url("#lib/assets/halftone.svg") repeat-x center bottom,
      radial-gradient(75% 90% at 50% 100%, black 30%, transparent);
    mask-composite: intersect;
  }
</style>
