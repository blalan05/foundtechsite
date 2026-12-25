<script>
  import CallToAction from "#lib/CallToAction.svelte";
  import Feature from "#lib/Feature.svelte";
  import Hero from "#lib/Hero.svelte";
  import SEOHead from "#lib/SEOHead.svelte";
</script>

<SEOHead
  title="Custom Raspberry Pi Displays and Camera Systems | FoundTech"
  description="Custom Raspberry Pi devices for museums and theaters: presence sensing, livestream and recording, 3D-printed cases, and on-site installation."
  crumbs={[
    { name: "Services", path: "/services" },
    { name: "Hardware", path: "/services/hardware" },
  ]}
/>

<Hero
  parent={{ href: "/services", label: "Services" }}
  lead="Devices that sense, stream and record. We do the whole build: the software, the electronics, the 3D-printed case and the installation."
>
  {#snippet title()}Custom <span class="brand-text">Raspberry Pi</span> devices{/snippet}
  <a class="button" href="/contact?topic=hardware">Tell us what you need built</a>
</Hero>

<div class="section container features">
  <Feature title="A theater camera for the house and backstage monitors">
    {#snippet media()}
      <div class="photos">
        <enhanced:img
          src="#lib/assets/projects/theater-camera-front.webp"
          alt="Theater camera with a large lens and a side microphone in a gray 3D-printed case"
          sizes="(min-width: 80rem) 34rem, (min-width: 52rem) 45vw, 92vw"
        />
        <enhanced:img
          src="#lib/assets/projects/theater-camera-back.webp"
          alt="Back of the camera box, with network, USB and HDMI ports"
          sizes="(min-width: 80rem) 17rem, (min-width: 52rem) 22vw, 46vw"
          loading="lazy"
        />
        <enhanced:img
          src="#lib/assets/projects/theater-camera-side.webp"
          alt="Side of the camera box, with cooling vents and a ball mount on top"
          sizes="(min-width: 80rem) 17rem, (min-width: 52rem) 22vw, 46vw"
          loading="lazy"
        />
      </div>
    {/snippet}
    <p>
      A theater needed to stream its performances to monitors around the building and record them at the same time. We
      built a Raspberry Pi system with a USB camera and a USB microphone, in a 3D-printed case made to hang in the
      theater.
    </p>
    <p>
      One box feeds several monitors and records locally. Staff start, stop and watch everything from a browser, so
      nobody juggles separate tools during a show.
    </p>
    <p>Run a theater? We also make <a href="/products/show-vue">ShowVue</a>, software for managing one.</p>
  </Feature>

  <section class="living-picture">
    <h2>A picture that comes to life when visitors walk up</h2>
    <p>
      A local museum wanted artwork that responds to the people in front of it. We wrote the software for a Raspberry Pi,
      added an infrared sensor that notices visitors, and designed and 3D-printed a case that hides the electronics
      behind the frame. Then we installed it.
    </p>
    <p>It responds by itself as people move through the gallery.</p>
  </section>
</div>

<CallToAction
  title="Have a device in mind?"
  text="Tell us what it should notice, show or record, and where it will live."
  topic="hardware"
/>

<style>
  .features {
    display: grid;
    gap: clamp(3rem, 7vw, 5rem);
  }

  .photos {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .photos :global(picture:first-child) {
    grid-column: 1 / -1;
  }

  .living-picture {
    display: grid;
    gap: 1rem;
    padding: clamp(1.5rem, 4vw, 3rem);
    border-left: 6px solid var(--green);
    border-radius: var(--radius);
    background: #eaf5fb;
  }

  .living-picture h2 {
    font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  }

  .living-picture p {
    max-width: 46rem;
  }
</style>
