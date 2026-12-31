<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
</script>

<SEOHead
  title="Replace a Spreadsheet With Custom Software | FoundTech"
  description="How to tell when a spreadsheet can't keep up, what to try first, and two tools we built for inventory and QuickBooks. From FoundTech in Appleton, Wisconsin."
  crumbs={[
    { name: "Services", path: "/services" },
    { name: "Replacing spreadsheets", path: "/services/spreadsheets" },
  ]}
/>

<Hero
  parent={{ href: "/services", label: "Services" }}
  lead="A spreadsheet is a good place to start. Here is how to tell when yours has turned into a second job, and what to try before you have something built."
>
  {#snippet title()}Replacing a <span class="brand-text">spreadsheet</span> that can't keep up{/snippet}
  <a class="button" href="/contact?topic=software">Tell us about your spreadsheet</a>
</Hero>

<div class="section container features">
  <div class="columns">
    <section>
      <h2>Signs that it's time</h2>
      <ul>
        <li>Somebody types the same numbers into it and into QuickBooks.</li>
        <li>Two people need it at once, or there are three copies and nobody knows which one is right.</li>
        <li>One person understands the formulas, and the work waits when they're away.</li>
        <li>You walk to the shelf to find out what's in stock, because the sheet might be wrong.</li>
      </ul>
    </section>

    <section>
      <h2>What to try, simplest first</h2>
      <ol>
        <li>
          <strong>Keep it.</strong> If it's right and nobody waits on it, tidy it up and move on. If the trouble is several
          copies, try one shared online copy first.
        </li>
        <li>
          <strong>Buy something ready-made.</strong> If your work is quotes, jobs, parts and invoices, look at
          <a href="/fullvue">FullVue, our ERP</a>.
        </li>
        <li>
          <strong>Automate one step.</strong> If retyping is the only trouble, a small tool that
          <a href="/services/quickbooks-integration">moves the numbers into QuickBooks</a> can be enough.
        </li>
        <li>
          <strong>Have it built.</strong> That makes sense when your work has steps no ready-made system knows about.
        </li>
      </ol>
    </section>
  </div>

  <Feature title="Built for vendors' price lists">
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-importer-columns.webp"
        alt="Column mapping: description, size and finish joined into one description field"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      A client had thousands of parts to get from vendors' files into QuickBooks Online. They match a
      vendor's columns and save the match for next time. The importer then works out the sales prices, shows which rows
      have a problem, and loads the items.
    </p>
    <a class="button secondary" href="/products/inventory-importer">See the Inventory Importer</a>
  </Feature>

  <Feature title="Built for stock you have to trace" flip>
    {#snippet media()}
      <enhanced:img
        src="#lib/assets/projects/inventory-control-lots.webp"
        alt="Lots screen: each lot with its quantity, unit, part, allergens and move date, and buttons to move or hold it"
        sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        loading="lazy"
      />
    {/snippet}
    <p>
      Food production has to know which lot went where. This system follows raw materials, work in progress and finished
      goods by lot, with recipes, bins and quality holds.
    </p>
    <a class="button secondary" href="/services/inventory-software">See the inventory system</a>
  </Feature>
</div>

<CallToAction
  title="What does your spreadsheet do?"
  text="Tell us who uses it, what goes wrong and where the numbers go next. You don't need to send the file."
  topic="software"
/>
