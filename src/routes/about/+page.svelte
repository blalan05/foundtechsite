<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Hero from "#lib/Hero.svelte";
  import Icon from "#lib/Icon.svelte";
  import SEOHead from "#lib/SEOHead.svelte";

  /** @type {{ icon: import('#lib/Icon.svelte').IconName, title: string, text: string }[]} */
  const PRINCIPLES = [
    {
      icon: "gavel",
      title: "Integrity",
      text: "We value transparency and honesty in every part of our work. We are deliberate about being clear in what we say and do.",
    },
    {
      icon: "runner",
      title: "Enthusiasm",
      text: "We have a passion for solving small business problems. Seeing companies succeed is what drives our work.",
    },
    {
      icon: "chart",
      title: "Continuous improvement",
      text: "We are always looking for better ways to work, better products and a better customer experience, and we adapt when conditions change.",
    },
    {
      icon: "handshake",
      title: "Collaboration",
      text: "Whether we're working with customers or with each other, we aim for outcomes that are good for both sides.",
    },
    {
      icon: "flask",
      title: "Experimentation",
      text: "We look for chances to challenge the status quo.",
    },
  ];
</script>

<SEOHead
  title="About Foundational Technologies (FoundTech), Appleton WI"
  description="Foundational Technologies is a veteran-owned software company in Appleton, Wisconsin. We build custom software and hardware for small businesses, and make FullVue."
/>

<Hero
  lead="Our focus is giving small businesses useful, efficient software. When you write to us, the people who build it answer."
>
  {#snippet title()}A <span class="brand-text unbroken">veteran-owned</span> software company in Appleton, Wisconsin{/snippet}
  <a class="button" href="/contact">Tell us what you need</a>
</Hero>

<div class="section container story">
  <section>
    <h2>Why we started</h2>
    <p>
      Throughout our careers, we saw small businesses overlooked when it came to affordable, approachable software. We
      started FoundTech to fill that gap.
    </p>
  </section>
  <section>
    <h2>How we do it</h2>
    <p>
      We build for small businesses from the very start, instead of shrinking software made for large ones. And we keep
      our own way of working lean, so we can pass the savings on to you.
    </p>
  </section>
  <section>
    <h2>What we make</h2>
    <p>
      <a href="/services">Custom software and QuickBooks tools</a>, <a href="/services/hardware">devices built on the
      Raspberry Pi</a>, and our own products: <a href="/fullvue">FullVue</a>, an ERP, and
      <a href="/products/show-vue">ShowVue</a>, for theaters.
    </p>
  </section>
</div>

<section class="principles">
  <div class="section container">
    <h2>Our guiding principles</h2>
    <ul>
      {#each PRINCIPLES as { icon, title, text } (title)}
        <li>
          <Icon name={icon} />
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      {/each}
    </ul>
  </div>
</section>

<CallToAction title="How can we help your company?" text="Tell us how you work today and what you'd like to be easier." />

<style>
  /* Moves to the next line whole, and breaks at its hyphen only when it is wider than the screen. */
  .unbroken {
    display: inline-block;
  }

  .story {
    display: grid;
    gap: 2.5rem clamp(2rem, 5vw, 4rem);
  }

  .story section {
    display: grid;
    align-content: start;
    gap: 0.75rem;
  }

  .story h2 {
    font-size: 1.5rem;
  }

  .principles {
    background: linear-gradient(#e6f3fb, white);
  }

  .principles .section {
    display: grid;
    gap: 2.5rem;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    gap: 2.5rem 2rem;
    list-style: none;
  }

  li {
    display: grid;
    align-content: start;
    gap: 0.75rem;
  }

  @media (min-width: 52rem) {
    .story {
      grid-template-columns: repeat(3, 1fr);
    }
  }
</style>
