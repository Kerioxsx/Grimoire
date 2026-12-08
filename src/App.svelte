<script lang="ts">
  import Starfield from "./lib/art/Starfield.svelte";
  import RuneCircle from "./lib/art/RuneCircle.svelte";
  import Spellbook from "./lib/art/Spellbook.svelte";
  import MenuTile from "./lib/MenuTile.svelte";
  import { motion } from "./lib/motion.svelte";

  const letters = "GRIMOIRE".split("");
  const tiles = [
    { icon: "collection", title: "Collection", blurb: "Every card you own, in its binder" },
    { icon: "scan", title: "Scan", blurb: "Add cards with your phone camera" },
    { icon: "decks", title: "Decks", blurb: "Build fair decks from your cards" },
    { icon: "rules", title: "Rules", blurb: "Learn how to duel, step by step" },
  ] as const;

  $effect(() => {
    document.documentElement.dataset.reduceMotion = String(motion.reduced);
  });

  // The intro plays once; a click or any key jumps every one-off animation to its end.
  function skip() {
    for (const a of document.getAnimations()) {
      if (a.effect?.getTiming().iterations !== Infinity) a.finish();
    }
  }
</script>

<svelte:window onkeydown={skip} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="stage" onclick={skip}>
  <div class="vignette"></div>
  {#key motion.reduced}<Starfield />{/key}

  <div class="hero">
    <div class="circle"><RuneCircle /></div>
    <div class="book"><Spellbook /></div>
  </div>

  <header>
    <h1 aria-label="Grimoire">
      {#each letters as l, i}
        <span style="--i: {i}">{l}</span>
      {/each}
    </h1>
    <p class="tagline">Your cards. Your decks. Your game night.</p>
  </header>

  <nav>
    {#each tiles as t, i}
      <MenuTile icon={t.icon} title={t.title} blurb={t.blurb} index={i} />
    {/each}
  </nav>

  <label class="motion-switch">
    <input type="checkbox" bind:checked={motion.reduced} />
    <span class="track"><span class="knob"></span></span>
    Reduce motion
  </label>
</div>

<style>
  .stage {
    position: relative; height: 100%; overflow: hidden;
    display: grid; grid-template-rows: 1fr auto auto; justify-items: center;
    padding: 0 1.5rem 2.2rem;
    background:
      radial-gradient(ellipse 70% 55% at 50% 38%, rgba(110, 60, 210, 0.35), transparent 70%),
      radial-gradient(ellipse at 50% 120%, rgba(201, 149, 46, 0.18), transparent 60%),
      linear-gradient(var(--bg), var(--bg-deep));
  }
  .vignette { position: absolute; inset: 0; pointer-events: none; box-shadow: inset 0 0 180px 40px rgba(0, 0, 0, 0.7); }

  .hero { position: relative; width: min(520px, 62vh); aspect-ratio: 1; align-self: center; margin-top: 1rem; }
  .circle { position: absolute; inset: 0; animation: fade 1.2s ease-out both; }
  .book {
    position: absolute; left: 7%; right: 7%; top: 14%; bottom: 8%;
    animation: book-in 1.1s 0.4s cubic-bezier(.2,.8,.2,1) both;
  }

  header { text-align: center; margin-top: -3.5rem; position: relative; }
  h1 {
    margin: 0; font-family: var(--font-display); font-weight: 700;
    font-size: clamp(2.6rem, 6vw, 4.2rem); letter-spacing: 0.32em; padding-left: 0.32em;
  }
  h1 span {
    display: inline-block;
    background: linear-gradient(100deg, #c9952e 0%, #ffe9a8 25%, #f4cf73 45%, #fff6d8 50%, #c9952e 70%, #f4cf73 100%);
    background-size: 300% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 0 14px rgba(244, 207, 115, 0.35)) drop-shadow(0 2px 0 #3a1f6e);
    opacity: 0;
    animation:
      letter-in 0.6s calc(0.8s + var(--i) * 0.07s) cubic-bezier(.2,.8,.2,1.3) forwards,
      shimmer 6s calc(2s + var(--i) * 0.08s) linear infinite;
  }
  .tagline {
    margin: 0.4rem 0 1.6rem; color: var(--ink-dim); letter-spacing: 0.18em; font-size: 0.85rem;
    text-transform: uppercase; animation: fade 0.8s 1.3s both;
  }

  nav { display: flex; gap: 1.1rem; flex-wrap: wrap; justify-content: center; position: relative; }

  .motion-switch {
    position: absolute; right: 1.2rem; bottom: 1rem; display: flex; align-items: center; gap: 0.55rem;
    color: var(--ink-dim); font-size: 0.8rem; cursor: pointer; animation: fade 0.6s 2s both;
  }
  .motion-switch input { position: absolute; opacity: 0; pointer-events: none; }
  .track {
    width: 34px; height: 18px; border-radius: 9px; background: rgba(183, 139, 255, 0.2);
    border: 1px solid rgba(183, 139, 255, 0.45); position: relative; transition: background var(--speed);
  }
  .knob {
    position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 50%;
    background: var(--accent); transition: transform 0.2s ease, background 0.2s;
  }
  input:checked + .track { background: rgba(244, 207, 115, 0.25); border-color: var(--gold); }
  input:checked + .track .knob { transform: translateX(16px); background: var(--gold); }
  input:focus-visible + .track { outline: 2px solid var(--gold); outline-offset: 2px; }

  @keyframes fade { from { opacity: 0; } }
  @keyframes book-in { from { opacity: 0; transform: translateY(40px) scale(0.9); } }
  @keyframes letter-in {
    from { opacity: 0; transform: translateY(18px) rotateX(80deg) scale(0.8); filter: blur(6px); }
    to { opacity: 1; transform: none; }
  }
  @keyframes shimmer { from { background-position: 100% 0; } to { background-position: -200% 0; } }
</style>
