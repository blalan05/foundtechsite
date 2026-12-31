<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
  import { FULLVUE_SITE } from "#lib/site.js";
</script>

<SEOHead
  title="QuickBooks Online Integration & Custom Tools | FoundTech"
  description="Custom tools that load data into QuickBooks Online, built in Appleton, Wisconsin. See the bulk importer we built, and what our ERP sends to QuickBooks."
  crumbs={[
    { name: "Services", path: "/services" },
    { name: "QuickBooks integration", path: "/services/quickbooks-integration" },
  ]}
/>

<Hero
  parent={{ href: "/services", label: "Services" }}
  lead="If someone at your company retypes numbers into QuickBooks that already sit in a file or another system, we can build the tool that does it for them."
>
  {#snippet title()}Custom tools for <span class="brand-text">QuickBooks Online</span>{/snippet}
  <a class="button" href="/contact?topic=integration">Tell us what you retype</a>
</Hero>

<div class="section container features">
  <Feature title="Load thousands of items at once">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-importer.webp"
        alt="Inventory Importer connected to QuickBooks, with a file chosen and 47 items checked and ready"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      We built the Inventory Importer for a client with a very large parts list. It connects to QuickBooks Online, reads
      a vendor's file, works out the sales price from the cost, shows which rows have a problem, and then loads the
      items.
    </p>
    <a class="button secondary" href="/products/inventory-importer">See how the importer works</a>
  </Feature>

  <div class="columns">
    <section>
      <h2>Send invoices on from the job</h2>
      <p>
        Once it's connected, FullVue, the ERP we make, sends invoices and vendors' bills to QuickBooks Online when you
        save them. Payments you record under Invoicing and Purchasing go too, and so do your customers' online payments.
        It goes one way: nothing is pulled back, and your jobs and inventory stay in FullVue.
      </p>
      <p>
        Your accountant keeps working in QuickBooks. Send one invoice first and check it together before you rely on it.
      </p>
      <p><a href="{FULLVUE_SITE}/integrations/quickbooks">How FullVue works with QuickBooks Online</a></p>
    </section>
    <section>
      <h2>What to tell us</h2>
      <p>You don't need a specification. These four answers are enough to start:</p>
      <ul>
        <li>Where the numbers are now: a spreadsheet, a vendor's file, another program</li>
        <li>What should end up in QuickBooks: items, invoices, bills, payments</li>
        <li>How often it happens, and roughly how many rows</li>
        <li>Whether you use QuickBooks Online or QuickBooks Desktop</li>
      </ul>
    </section>
  </div>
</div>

<CallToAction
  title="What do you type twice?"
  text="Tell us which numbers, from where to where. We'll tell you whether a tool is worth building."
  topic="integration"
/>

<style>
  .features {
    display: grid;
    gap: clamp(3rem, 7vw, 5rem);
  }
</style>
