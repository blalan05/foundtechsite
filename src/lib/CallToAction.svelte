<script>
  /** @type {{ title: string, text?: string, topic?: string, label?: string, children?: import('svelte').Snippet }} */
  let { title, text, topic, label = "Tell us what you need", children } = $props();
</script>

<section class="on-dark">
  <div class="dots" aria-hidden="true"></div>
  <div class="container">
    <h2>{title}</h2>
    {#if text}
      <p class="lead">{text}</p>
    {/if}
    <div class="actions">
      <a class="button" href={topic ? `/contact?topic=${topic}` : "/contact"}>{label}</a>
      {@render children?.()}
    </div>
  </div>
</section>

<style>
  section {
    position: relative;
    padding-block: var(--space);
    overflow: hidden;
    color: white;
    background: var(--dark);
  }

  .container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.25rem;
    text-align: center;
  }

  h2 {
    max-width: 44rem;
  }

  .actions {
    justify-content: center;
    margin-top: 0.75rem;
  }

  .dots {
    position: absolute;
    inset: 0;
    background: white;
    opacity: 0.13;
    mask: url("#lib/assets/halftone.svg") repeat-x center bottom;
  }
</style>
