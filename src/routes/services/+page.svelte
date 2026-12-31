<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import CardGrid from "#lib/CardGrid.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import HowItWorks from "#lib/HowItWorks.svelte";
  import SEOHead from "#lib/SEOHead.svelte";

  const SERVICES = [
    {
      title: "Inventory software",
      text: "Know what you have, where it is and which lot it came from.",
      href: "/services/inventory-software",
      label: "Custom inventory software",
    },
    {
      title: "QuickBooks integration",
      text: "Load items in bulk, or send invoices and bills on, without typing them again.",
      href: "/services/quickbooks-integration",
      label: "QuickBooks Online integration",
    },
    {
      title: "Hardware",
      text: "Raspberry Pi devices with their own software, electronics and 3D-printed case.",
      href: "/services/hardware",
      label: "Hardware builds",
    },
    {
      title: "Maintenance and support",
      text: "We look after the software we build, and change it when your business changes.",
      href: "/contact?topic=software",
      label: "Ask about support",
    },
  ];
</script>

<SEOHead
  title="Custom Software, Inventory & QuickBooks Projects | FoundTech"
  description="Custom inventory software, QuickBooks Online tools and hardware for small manufacturers and hands-on businesses, built in Appleton, Wisconsin. See recent projects."
/>

<Hero>
  {#snippet title()}Custom software built around <span class="brand-text">how you work</span>{/snippet}
  {#snippet lead()}
    For small manufacturers, trades and other hands-on businesses that have
    <a href="/services/spreadsheets">outgrown their spreadsheets</a>. Built in Appleton, Wisconsin, by the people you
    talk to.
  {/snippet}
  <a class="button" href="/contact?topic=software">Tell us what you need</a>
  <a class="button secondary" href="#projects">See recent projects</a>
</Hero>

<section class="section container">
  <h2>What we build</h2>
  <CardGrid cards={SERVICES} />
</section>

<section class="section container projects" id="projects">
  <h2>Recent projects</h2>

  <Feature title="Inventory Importer" heading="h3">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-importer.webp"
        alt="The importer's main screen: choose a vendor and a file, set the pricing, then check each item"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      A client had thousands of parts to get into QuickBooks Online. We built a desktop app that reads each vendor's
      file, checks every row and loads the items in bulk, so nobody has to type them in.
    </p>
    <a class="button secondary" href="/products/inventory-importer">See how the importer works</a>
  </Feature>

  <Feature title="Inventory control system" heading="h3" flip>
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-control-bins.webp"
        alt="Bins and locations screen with counts of occupied, empty and quarantined bins"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      An inventory system for food production and manufacturing. It tracks raw materials, work in progress and finished
      goods as they move, with recipes, lot tracking, quality control and certification requirements.
    </p>
    <a class="button secondary" href="/services/inventory-software">See the inventory system</a>
  </Feature>

  <Feature title="Theater camera box" heading="h3">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/theater-camera-front.webp"
        alt="Camera with a large lens and a side microphone in a gray 3D-printed case"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      One box that streams a theater's performances to several monitors and records them at the same time. We wrote the
      software, put the electronics together, and designed and 3D-printed the case.
    </p>
    <a class="button secondary" href="/services/hardware">See our hardware projects</a>
  </Feature>
</section>

<section class="section container start">
  <h2>How it starts</h2>
  <HowItWorks />
  <div class="columns">
    <section>
      <h2>What changes the price</h2>
      <p>These four things change it the most, so tell us what you know:</p>
      <ul>
        <li>How many people will use it, and in how many places</li>
        <li>What it has to work with: QuickBooks Online, a scanner, a vendor's file</li>
        <li>How much of your old data has to come along</li>
        <li>Whether it needs its own hardware, such as a camera or a sensor</li>
      </ul>
    </section>
    <section>
      <h2>Not sure you need something custom?</h2>
      <p>
        <a href="/fullvue">FullVue</a>, the ERP we make, already covers quotes, jobs, purchasing, inventory and
        invoicing. Most of its prices are posted, so you can see what it costs before you talk to anyone. If it fits, we'll
        say so.
      </p>
    </section>
  </div>
</section>

<CallToAction
  title="Tell us what's slowing you down"
  text="Describe the job in a few lines. If we can help, we'll tell you how."
  topic="software"
/>

<style>
  .section {
    display: grid;
    gap: 2rem;
  }

  .projects {
    gap: clamp(3rem, 7vw, 5rem);
    padding-top: 0;
  }

  .start {
    gap: clamp(2rem, 5vw, 3.5rem);
    padding-top: 0;
  }
</style>
