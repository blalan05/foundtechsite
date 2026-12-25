<script>
  /**
   * @type {{
   *   cards: { title: string, text: string, href: string, label: string, badge?: string }[],
   *   heading?: 'h2' | 'h3',
   * }}
   */
  let { cards, heading = "h3" } = $props();
</script>

<ul class={{ pairs: cards.length % 2 === 0, threes: cards.length % 3 === 0 }}>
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
    gap: 1.25rem;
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

  /* Only column counts that divide the cards evenly, so none is left alone on a row. */
  @media (min-width: 34rem) {
    .pairs {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 51rem) {
    .threes {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 67rem) {
    ul:not(.threes) {
      grid-template-columns: repeat(4, 1fr);
    }
  }
</style>
