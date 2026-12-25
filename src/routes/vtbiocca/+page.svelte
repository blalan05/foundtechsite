<script>
  import SEOHead from "#lib/SEOHead.svelte";
  import { FULLVUE_SITE } from "#lib/site.js";

  let playing = $state(false);
</script>

<SEOHead title="FullVue Overview Webinar | FoundTech" description="A recorded overview of FullVue from January 2024." />

<section class="section container">
  <h1>FullVue overview webinar</h1>
  <p>
    Recorded in January 2024. FullVue has changed since then; <a href={FULLVUE_SITE}>see it as it is today at fullvue.io</a>.
  </p>
  <div class="video">
    {#if playing}
      <iframe
        src="https://www.youtube-nocookie.com/embed/nG3_eaMSI2w?autoplay=1"
        title="FullVue Overview Webinar"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen
      ></iframe>
    {:else}
      <!-- YouTube sets its cookies as soon as its player loads, so it waits until someone asks for it. -->
      <button class="button" type="button" onclick={() => (playing = true)}>Play the video from YouTube</button>
    {/if}
  </div>
</section>

<style>
  .section {
    display: grid;
    gap: 1.25rem;
  }

  .video {
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 9;
    border-radius: var(--radius);
    background: var(--dark);
    overflow: hidden;
  }

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
</style>
