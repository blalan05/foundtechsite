<script>
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
  import { EMAIL } from "#lib/site.js";
</script>

<SEOHead
  title="Thanks, we got your message | FoundTech"
  description="Your message is in. A real person replies within one business day."
/>

<Hero>
  {#snippet title()}Thanks, we got your <span class="brand-text">message</span>{/snippet}
  {#snippet lead()}
    A real person will reply within one business day. If you don't hear from us, check your spam folder or email
    <a href="mailto:{EMAIL}">{EMAIL}</a>.
  {/snippet}
  <a class="button" href="/services#projects">See our work</a>
  <a class="button secondary" href="/fullvue">About FullVue</a>
</Hero>
