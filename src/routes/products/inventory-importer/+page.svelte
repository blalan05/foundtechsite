<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";

  const STEPS = [
    "Choose the vendor and open the file they sent you.",
    "Match its columns to the fields QuickBooks needs. Save the match for next time.",
    "Set your pricing rule, and the sales prices follow from the costs.",
    "Check the list. Every row is marked valid, warning or error, and you can edit it on the spot.",
    "Import. The items go into your QuickBooks Online company.",
  ];
</script>

<SEOHead
  title="Bulk Import Inventory Into QuickBooks Online | FoundTech"
  description="The Inventory Importer loads thousands of items into QuickBooks Online from vendor files: match the columns, set your prices, check every row, import."
  crumbs={[
    { name: "Products", path: "/products" },
    { name: "Inventory Importer", path: "/products/inventory-importer" },
  ]}
/>

<Hero
  parent={{ href: "/products", label: "Products" }}
  lead="The Inventory Importer is a desktop app that loads hundreds or thousands of items from a vendor's file, so nobody has to type them in one at a time."
>
  {#snippet title()}Bulk import inventory into <span class="brand-text">QuickBooks Online</span>{/snippet}
  <a class="button" href="/contact?topic=integration">Ask about the importer</a>
</Hero>

<div class="section container features">
  <Feature title="How it works">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-importer.webp"
        alt="Inventory Importer connected to QuickBooks, with a file chosen and 47 items checked and ready"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
      />
    {/snippet}
    <ol>
      {#each STEPS as step (step)}
        <li>{step}</li>
      {/each}
    </ol>
  </Feature>

  <Feature title="It copes with the way vendors write their lists" flip>
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-importer-columns.webp"
        alt="Column mapping: description, size and finish joined into one description field"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      Vendors split things up differently. You can join several columns into one field, such as description, size and
      finish, and set one income, expense and asset account for the whole file.
    </p>
  </Feature>

  <section class="origin">
    <h2>Can we use it?</h2>
    <p>
      We built the importer for one client with a very large parts list. If you have the same problem, tell us which
      vendors you buy from and what their files look like, and we'll tell you what it would take to set it up for you.
    </p>
    <p>
      Need more than items in QuickBooks? See our <a href="/services/quickbooks-integration">QuickBooks integration work</a>.
    </p>
  </section>
</div>

<CallToAction
  title="Still typing in parts by hand?"
  text="Tell us how many items you have and what the vendor's file looks like."
  topic="integration"
  label="Ask about the importer"
/>

<style>
  .features {
    display: grid;
    gap: clamp(3rem, 7vw, 5rem);
  }

  ol {
    padding-left: 1.5rem;
  }

  li + li {
    margin-top: 0.75rem;
  }

  .origin {
    display: grid;
    gap: 1rem;
    max-width: 46rem;
  }

  .origin h2 {
    font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  }
</style>
