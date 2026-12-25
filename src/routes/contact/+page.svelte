<script>
  import ContactForm from "#lib/ContactForm.svelte";
  import HowItWorks from "#lib/HowItWorks.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
  import { EMAIL } from "#lib/site.js";
</script>

<SEOHead
  title="Contact FoundTech | Start Your Custom Software Project"
  description="Tell us about your project: custom software, an integration, a hardware build or FullVue ERP. A real person replies within one business day."
/>

<section class="section">
  <div class="container layout">
    <div class="block">
      <h1>Tell us what you <span class="brand-text">need</span></h1>
      <p class="lead">
        Software, a connection between systems, a device, or a question about FullVue or ShowVue. We're in Appleton,
        Wisconsin, and your message goes to the people who write the code.
      </p>
    </div>
    <!-- Before the rest of the text, so a phone shows it on the first screen. -->
    <div class="form"><ContactForm /></div>
    <div class="block">
      <h2>What happens next</h2>
      <HowItWorks />
      <p>Prefer email? Write to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
    </div>
  </div>
</section>

<style>
  section {
    background: linear-gradient(#dff0fa, white 32rem);
  }

  .layout {
    display: grid;
    gap: 2rem clamp(2rem, 5vw, 4rem);
    align-items: start;
  }

  .block,
  .form {
    min-width: 0;
  }

  .block {
    display: grid;
    gap: 1.25rem;
  }

  h2 {
    font-size: 1.25rem;
  }

  @media (min-width: 60rem) {
    .layout {
      grid-template: auto 1fr / 1fr 1.35fr;
    }

    .form {
      grid-area: 1 / 2 / span 2;
    }
  }
</style>
