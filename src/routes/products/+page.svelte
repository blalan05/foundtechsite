<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import CardGrid from "#lib/CardGrid.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";

  const PRODUCTS = [
    {
      title: "FullVue",
      text: "Our main product: an ERP for small businesses that bill time and materials. Quotes customers can sign online, jobs, scheduling, invoicing, purchasing, inventory, counter sales and attendance in one system.",
      href: "/fullvue",
      label: "See what FullVue does",
    },
    {
      title: "ShowVue",
      badge: "Early access",
      text: "Theater management for community and small professional theaters: season planning, casting, box office, concessions and rentals.",
      href: "/products/show-vue",
      label: "Look at ShowVue",
    },
    {
      title: "Inventory Importer",
      text: "A desktop app that loads thousands of items from vendor files into QuickBooks Online. First built for one client.",
      href: "/products/inventory-importer",
      label: "See how the importer works",
    },
  ];
</script>

<SEOHead
  title="Products: FullVue, ShowVue & Inventory Importer | FoundTech"
  description="Software made by FoundTech: FullVue ERP for small businesses, ShowVue for theaters, and a bulk inventory importer for QuickBooks Online."
/>

<Hero lead="Software we build, run and support ourselves.">
  {#snippet title()}Our <span class="brand-text">products</span>{/snippet}
</Hero>

<section class="section container">
  <CardGrid cards={PRODUCTS} heading="h2" />
</section>

<CallToAction
  title="None of these fit?"
  text="We also build software from scratch, around the way you work."
  topic="software"
>
  <a class="button secondary" href="/services">See our services</a>
</CallToAction>
