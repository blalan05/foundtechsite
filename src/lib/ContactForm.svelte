<script>
  import { goto, preloadCode } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { onMount } from "svelte";
  import { track } from "#lib/analytics.js";
  import { EMAIL } from "#lib/site.js";

  const TOPICS = [
    { value: "software", label: "Custom software" },
    { value: "integration", label: "QuickBooks or connecting systems" },
    { value: "hardware", label: "A hardware build" },
    { value: "fullvue", label: "FullVue" },
    { value: "showvue", label: "ShowVue" },
    { value: "other", label: "Something else" },
  ];

  /** Starts empty-handed, so Svelte keeps a choice made before this script arrived. @type {string | undefined} */
  let topic = $state();
  let sending = $state(false);
  let failed = $state(false);
  let started = false;

  // Buttons around the site link here with ?topic=..., so visitors don't have to say it again.
  onMount(() => {
    const asked = new URLSearchParams(location.search).get("topic");
    if (!topic && TOPICS.some(({ value }) => value === asked)) topic = asked ?? "";
  });

  function onfocusin() {
    if (started) return;
    started = true;
    track("contact_start");
    // Fetched before the message goes, so a connection that drops right after can't hide that it arrived.
    // If this fails, the page is fetched after the send instead.
    preloadCode("/thank-you").catch(() => {});
  }

  /**
   * Sends the form in place, so a failure keeps what was typed.
   * Without JavaScript the browser posts it to the same address by itself.
   * @param {SubmitEvent & { currentTarget: HTMLFormElement }} event
   */
  async function onsubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    sending = true;
    failed = false;
    try {
      const fields = [...new FormData(form)].map(([name, value]) => [name, String(value)]);
      const response = await fetch(form.action, { method: "POST", body: new URLSearchParams(fields) });
      if (!response.ok) throw new Error(`The form answered ${response.status}`);
      track("generate_lead", { form: "contact", topic: topic || "none" });
      await goto(resolve("/thank-you"));
    } catch {
      failed = true;
      track("contact_error");
    } finally {
      sending = false;
    }
  }
</script>

<form
  name="contact"
  method="POST"
  action="/thank-you"
  data-netlify="true"
  netlify-honeypot="bot-field"
  {onfocusin}
  {onsubmit}
>
  <input type="hidden" name="form-name" value="contact" />
  <!-- Netlify fills in the number, so mail programs don't pile every message into one thread. -->
  <input type="hidden" name="subject" data-remove-prefix value={"Website message (%{submissionId})"} />
  <p class="trap" aria-hidden="true">
    <label>Leave this empty: <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
  </p>

  <div class="field">
    <label for="first-name">First name</label>
    <input id="first-name" name="firstName" type="text" autocomplete="given-name" required />
  </div>
  <div class="field">
    <label for="last-name">Last name</label>
    <input id="last-name" name="lastName" type="text" autocomplete="family-name" required />
  </div>
  <div class="field">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email" required />
  </div>
  <div class="field">
    <label for="phone">Phone <span>(optional)</span></label>
    <input id="phone" name="phoneNumber" type="tel" autocomplete="tel" />
  </div>
  <div class="field">
    <label for="company">Company <span>(optional)</span></label>
    <input id="company" name="company" type="text" autocomplete="organization" />
  </div>
  <div class="field">
    <label for="topic">What is it about? <span>(optional)</span></label>
    <select id="topic" name="topic" bind:value={topic}>
      <option value="">Choose one</option>
      {#each TOPICS as { value, label } (value)}
        <option {value}>{label}</option>
      {/each}
    </select>
  </div>
  <div class="field wide">
    <label for="message">How can we help?</label>
    <textarea id="message" name="message" rows="5" aria-describedby="message-hint" required></textarea>
    <p id="message-hint" class="hint">A sentence or two is plenty: what you do now, and what gets in the way.</p>
  </div>

  <div class="wide send">
    <div role="alert">
      {#if failed}
        <p class="failed">
          Your message didn't go through, and nothing you typed was lost. Try again, or email
          <a href="mailto:{EMAIL}">{EMAIL}</a>.
        </p>
      {/if}
    </div>
    <button class="button" type="submit" aria-disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
    <p class="hint">Our <a href="/privacy-policy">privacy policy</a> says what we do with your details.</p>
  </div>
</form>

<style>
  form {
    position: relative;
    display: grid;
    gap: 1.25rem;
    padding: clamp(1.25rem, 4vw, 2.25rem);
    border-radius: var(--radius-large);
    background: white;
    box-shadow: var(--shadow);
  }

  .trap {
    position: absolute;
    left: -9999px;
  }

  .field {
    display: flex;
    flex-direction: column;
    /* Boxes side by side stay in line when one label needs two lines. */
    justify-content: space-between;
    gap: 0.375rem;
  }

  label {
    font-weight: 500;
  }

  label span,
  .hint {
    color: var(--ink-soft);
    font-size: 0.9375rem;
    font-weight: 400;
  }

  input,
  select,
  textarea {
    width: 100%;
    min-height: 3rem;
    padding: 0.625rem 0.75rem;
    border: 1px solid #75828f;
    border-radius: var(--radius);
    color: inherit;
    background: white;
    font: inherit;
    /* Leaves room for the label when the browser scrolls to an empty field. */
    scroll-margin-top: 2.5rem;
  }

  textarea {
    resize: vertical;
  }

  .send {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  [role="alert"] {
    width: 100%;
  }

  [role="alert"]:empty {
    display: contents;
  }

  .failed {
    color: #a11a1a;
    font-weight: 500;
  }

  @media (min-width: 40rem) {
    form {
      grid-template-columns: 1fr 1fr;
    }

    .wide {
      grid-column: 1 / -1;
    }
  }
</style>
