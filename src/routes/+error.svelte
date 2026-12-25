<script>
  import { page } from "$app/state";
  import Hero from "#lib/Hero.svelte";

  const missing = $derived(page.status === 404);
</script>

<svelte:head>
  <title>{missing ? "Page not found | FoundTech" : "Something went wrong | FoundTech"}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<Hero lead="Here's where most people are headed.">
  {#snippet title()}{missing ? "That page doesn't exist" : "Something went wrong"}{/snippet}
  <a class="button" href="/services">Our services</a>
  <a class="button secondary" href="/fullvue">FullVue</a>
  <a class="button secondary" href="/contact">Contact us</a>
</Hero>
