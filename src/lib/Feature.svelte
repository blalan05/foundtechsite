<script>
  /**
   * A picture beside its text; on phones the picture comes first.
   * @type {{
   *   title: string,
   *   heading?: 'h2' | 'h3',
   *   flip?: boolean,
   *   media: import('svelte').Snippet,
   *   children: import('svelte').Snippet,
   * }}
   */
  let { title, heading = "h2", flip = false, media, children } = $props();
</script>

<section class={{ flip }}>
  <div class="media">{@render media()}</div>
  <div class="text">
    <svelte:element this={heading} class="title">{title}</svelte:element>
    {@render children()}
  </div>
</section>

<style>
  section {
    display: grid;
    gap: clamp(1.75rem, 5vw, 4rem);
    align-items: center;
  }

  .media :global(img) {
    display: block;
    width: 100%;
    border-radius: var(--radius-large);
    box-shadow: var(--shadow);
  }

  .text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .title {
    font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  }

  @media (min-width: 52rem) {
    section {
      grid-template-columns: 1fr 1fr;
    }

    .flip .media {
      order: 2;
    }
  }
</style>
