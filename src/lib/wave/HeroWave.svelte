<script>
  import { onMount } from "svelte";

  /** @type {HTMLCanvasElement} */
  let canvas;
  /** @type {ReturnType<typeof import('./field.js').startWave>} */
  let wave = null;
  let ready = $state(false);
  let moving = $state(true);

  onMount(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    moving = !reducedMotion.matches;
    let left = false;

    // The text and the main button come first; the wave loads once the page is idle, or after 2 s on a busy computer.
    const start = async () => {
      const { startWave } = await import("./field.js");
      if (left) return;
      wave = startWave(canvas, { moving });
      ready = wave !== null;
    };
    if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 2000 });
    else setTimeout(start, 200);

    const onPreferenceChange = () => setMoving(!reducedMotion.matches);
    reducedMotion.addEventListener("change", onPreferenceChange);

    return () => {
      left = true;
      reducedMotion.removeEventListener("change", onPreferenceChange);
      wave?.destroy();
    };
  });

  /** @param {boolean} value */
  function setMoving(value) {
    moving = value;
    wave?.setMoving(value);
  }
</script>

<canvas bind:this={canvas} class={{ ready }} aria-hidden="true"></canvas>

{#if ready}
  <button type="button" onclick={() => setMoving(!moving)} aria-label={moving ? "Pause the background" : "Play the background"}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={moving ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z"} />
    </svg>
  </button>
{/if}

<style>
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.8s ease;
    pointer-events: none;
  }

  canvas.ready {
    opacity: 1;
  }

  button {
    position: absolute;
    right: 1rem;
    bottom: 1rem;
    z-index: 2;
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: var(--blue);
    background: transparent;
    cursor: pointer;
  }

  button:hover {
    background: rgb(255 255 255 / 60%);
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
    fill: currentcolor;
  }
</style>
