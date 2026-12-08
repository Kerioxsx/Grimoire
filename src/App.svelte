<script lang="ts">
  let reduceMotion = $state(false);
  $effect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
  });
</script>

<main>
  <div class="book" aria-hidden="true">📖</div>
  <h1>Grimoire</h1>
  <p>Your Yu-Gi-Oh collection, decks and game night.</p>
  <label>
    <input type="checkbox" bind:checked={reduceMotion} /> Reduce motion
  </label>
</main>

<style>
  main { height: 100%; display: grid; place-content: center; text-align: center; gap: 0.5rem; }
  h1 { margin: 0; font-size: 3rem; color: var(--accent); text-shadow: 0 0 24px var(--accent-glow); }
  p { color: var(--ink-dim); margin: 0 0 1rem; }
  label { color: var(--ink-dim); font-size: 0.9rem; }
  .book { font-size: 4rem; animation: float 3s ease-in-out infinite; }
  @keyframes float { 50% { transform: translateY(-10px); } }
  :global([data-reduce-motion="true"]) .book { animation: none; }
</style>
