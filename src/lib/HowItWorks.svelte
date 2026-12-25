<script>
  const STEPS = [
    "A real person reads your message and replies within one business day.",
    "We ask how you work today and what gets in the way.",
    "For custom work you get a quote, and nothing starts until we've agreed on it in writing.",
  ];
</script>

<ol>
  {#each STEPS as step (step)}
    <li>{step}</li>
  {/each}
</ol>

<style>
  ol {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    gap: 1rem 2rem;
    list-style: none;
    counter-reset: step;
  }

  li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    align-items: start;
    gap: 0.75rem;
    counter-increment: step;
  }

  li::before {
    content: counter(step);
    display: grid;
    place-items: center;
    height: 2rem;
    border-radius: 50%;
    color: white;
    background: var(--blue);
    font-weight: 700;
  }
</style>
