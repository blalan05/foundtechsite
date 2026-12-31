<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
</script>

<SEOHead
  title="Custom Inventory Software With Lot Tracking | FoundTech"
  description="Custom inventory software for food production and manufacturing: lots, bins, allergens, quality holds and recipes. Built by FoundTech in Appleton, Wisconsin."
  crumbs={[
    { name: "Services", path: "/services" },
    { name: "Inventory software", path: "/services/inventory-software" },
  ]}
/>

<Hero
  parent={{ href: "/services", label: "Services" }}
  lead="We built an inventory system for food production and manufacturing that follows raw materials, work in progress and finished goods by lot. Here is what it does. Yours would be built around what you make."
>
  {#snippet title()}Custom <span class="brand-text">inventory software</span> with lot tracking{/snippet}
  <a class="button" href="/contact?topic=software">Tell us what you track</a>
</Hero>

<div class="section container features">
  <Feature title="Every lot, and what happened to it">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-control-lots.webp"
        alt="Lots screen: each lot with its quantity, unit, part, allergens and move date, and buttons to move or hold it"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      Each lot shows its quantity, its bin, the day it last moved and any allergens. From the same row, staff can move it
      or put it on a quality hold. Recipes, kits and batches use the same lots.
    </p>
  </Feature>

  <Feature title="Every bin, and what's in it" flip>
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-control-bins.webp"
        alt="Bins and locations screen with counts of occupied, empty and quarantined bins"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      One screen lists every storage location, the lot in it and its storage condition, and counts how many are occupied,
      empty or quarantined.
    </p>
    <p>The client's names are blurred in these pictures.</p>
  </Feature>

  <section class="choice">
    <h2>Do you need something custom?</h2>
    <p>
      Maybe not. <a href="/fullvue">FullVue</a>, the ERP we make, tracks parts by quantity, by lot with an optional
      expiry date, or by serial number, next to your jobs, purchasing and invoicing. Custom software earns its cost when
      your process has steps that no ready-made system knows about. Tell us how you work and we'll say which one fits.
    </p>
    <p>
      Counting in a spreadsheet today? <a href="/services/spreadsheets">Here is how to tell when it's time to replace it</a>.
    </p>
  </section>
</div>

<CallToAction
  title="What do you need to keep track of?"
  text="Tell us what you make and how you count it today."
  topic="software"
/>

<style>
  .choice {
    display: grid;
    gap: 1rem;
    max-width: 46rem;
  }

  .choice h2 {
    font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  }
</style>
