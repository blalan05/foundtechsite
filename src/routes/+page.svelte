<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import CardGrid from "#lib/CardGrid.svelte";
  import Hero from "#lib/Hero.svelte";
  import HowItWorks from "#lib/HowItWorks.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
  import { FULLVUE_SITE, ORGANIZATION, ORIGIN } from "#lib/site.js";
  import HeroWave from "#lib/wave/HeroWave.svelte";

  const WEBSITE = {
    "@type": "WebSite",
    "@id": `${ORIGIN}/#website`,
    name: "FoundTech",
    alternateName: "Foundational Technologies",
    url: `${ORIGIN}/`,
    publisher: { "@id": ORGANIZATION["@id"] },
  };

  const SERVICES = [
    {
      title: "Custom software",
      text: "Inventory, job tracking and the other work your spreadsheets can't keep up with, built around how you already do it.",
      href: "/services",
      label: "See our services",
    },
    {
      title: "QuickBooks integration",
      text: "Stop typing the same numbers twice. We build tools that load your data into QuickBooks Online.",
      href: "/services/quickbooks-integration",
      label: "Connect QuickBooks Online",
    },
    {
      title: "Hardware",
      text: "Small devices that sense, stream and record. We do the software, the electronics, the case and the installation.",
      href: "/services/hardware",
      label: "See the hardware",
    },
    {
      title: "Ready-made software",
      text: "FullVue is our own ERP: quotes, jobs, purchasing and invoicing in one system, ready to use today.",
      href: "/fullvue",
      label: "Look at FullVue",
    },
  ];
</script>

<SEOHead
  title="Custom Software for Small Businesses | FoundTech, Appleton WI"
  description="A veteran-owned company in Appleton, Wisconsin. We build custom software, QuickBooks integrations and small devices, and make FullVue, an ERP for small businesses."
  schema={[WEBSITE]}
/>

<Hero
  lead="We're a small, veteran-owned company in Appleton, Wisconsin. We build software around the way you work, connect it to QuickBooks Online, and make FullVue, our own ERP."
>
  {#snippet title()}<span class="brand-text">Custom software</span> for&nbsp;small businesses{/snippet}
  {#snippet backdrop()}<HeroWave />{/snippet}
  <a class="button" href="/contact">Tell us what you need</a>
  <a class="button secondary" href="/services#projects">See our work</a>
</Hero>

<section class="section container">
  <h2>What we do</h2>
  <CardGrid cards={SERVICES} />
</section>

<section class="work">
  <div class="section container">
    <h2>Recent work</h2>
    <div class="projects">
      <article>
        <enhanced:img
          src="#lib/assets/projects/inventory-importer.webp"
          alt="The importer's main screen: choose a vendor and a file, set the pricing, then check each item"
          sizes="(min-width: 80rem) 24rem, (min-width: 52rem) 30vw, 92vw"
          loading="lazy"
        />
        <h3>Thousands of parts into QuickBooks Online</h3>
        <p>A desktop app that reads a vendor's file, checks every row and loads the items, so nobody types them in.</p>
        <a href="/products/inventory-importer">See the Inventory Importer</a>
      </article>
      <article>
        <enhanced:img
          src="#lib/assets/projects/inventory-control-bins.webp"
          alt="Bins and locations screen with counts of occupied, empty and quarantined bins"
          sizes="(min-width: 80rem) 24rem, (min-width: 52rem) 30vw, 92vw"
          loading="lazy"
        />
        <h3>Inventory control for food production</h3>
        <p>Raw materials, work in progress and finished goods, tracked by lot, with recipes and quality holds.</p>
        <a href="/services/inventory-software">See the inventory system</a>
      </article>
      <article>
        <enhanced:img
          src="#lib/assets/projects/theater-camera-front.webp"
          alt="Camera with a large lens and a side microphone in a gray 3D-printed case"
          sizes="(min-width: 80rem) 24rem, (min-width: 52rem) 30vw, 92vw"
          loading="lazy"
        />
        <h3>A camera box for a theater</h3>
        <p>Streams the show to the house and backstage monitors and records it at the same time, run from a browser.</p>
        <a href="/services/hardware">See the camera and more hardware</a>
      </article>
    </div>
  </div>
</section>

<section class="fullvue on-dark">
  <div class="section container">
    <div class="text">
      <h2>Need something that's ready today?</h2>
      <p class="lead">
        FullVue is the ERP we build and support. Quote the job, schedule it, track time and materials, and send the
        invoice, all in one system. The invoice can go straight on to QuickBooks Online.
      </p>
      <div class="actions">
        <a class="button" href="/fullvue">See what FullVue does</a>
        <a class="button secondary" id="home-fullvue-trial" href="{FULLVUE_SITE}/trial">Try it free for 14 days</a>
      </div>
    </div>
    <enhanced:img
      src="#lib/assets/fullvue/schedule.webp"
      alt="A week in FullVue's schedule, with trailer jobs laid out by day"
      sizes="(min-width: 80rem) 38rem, (min-width: 56rem) 50vw, 92vw"
      loading="lazy"
    />
  </div>
</section>

<section class="section container">
  <h2>How it starts</h2>
  <HowItWorks />
</section>

<CallToAction
  title="What's slowing you down?"
  text="Tell us about the spreadsheet, the double entry or the workaround. A few lines are enough."
/>

<style>
  .section {
    display: grid;
    gap: 2rem;
  }

  .work {
    background: linear-gradient(#e6f3fb, white);
  }

  .projects {
    display: grid;
    gap: 2.5rem 1.75rem;
  }

  article {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  article a {
    font-weight: 700;
  }

  article :global(img) {
    display: block;
    width: 100%;
    aspect-ratio: 1.65;
    object-fit: cover;
    object-position: top;
    margin-bottom: 0.5rem;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  .fullvue {
    color: white;
    background: linear-gradient(120deg, var(--blue-dark), var(--blue));
  }

  .fullvue .text {
    display: grid;
    align-content: center;
    gap: 1.25rem;
  }

  .fullvue :global(img) {
    display: block;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  @media (min-width: 52rem) {
    .projects {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 56rem) {
    .fullvue .section {
      grid-template-columns: 1fr 1.2fr;
      align-items: center;
      gap: 3.5rem;
    }
  }
</style>
