<script>
  /**
   * @type {{
   *   cards: { title: string, text: string, href: string, label: string, badge?: string }[],
   *   heading?: 'h2' | 'h3',
   * }}
   */
  let { cards, heading = "h3" } = $props();
</script>

<ul style:--columns={cards.length % 3 === 0 ? 3 : 4}>
  {#each cards as { title, text, href, label, badge } (title)}
    <li>
      <svelte:element this={heading} class="title">
        {title}
        {#if badge}<span class="badge">{badge}</span>{/if}
      </svelte:element>
      <p>{text}</p>
      <a {href}>{label}</a>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: grid;
    --gap: 1.25rem;
    /* As many columns as fit, but never more than --columns, so no card is left alone on a row. */
    grid-template-columns: repeat(
      auto-fit,
      minmax(min(100%, max(14.5rem, (100% - (var(--columns) - 1) * var(--gap)) / var(--columns))), 1fr)
    );
    gap: var(--gap);
    list-style: none;
  }

  li {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1.5rem;
    border: 1px solid var(--line);
    border-top: 4px solid var(--green);
    border-radius: var(--radius);
    background: white;
  }

  .title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.75rem;
    font-size: 1.25rem;
  }

  a {
    margin-top: auto;
    font-weight: 700;
  }
</style>
