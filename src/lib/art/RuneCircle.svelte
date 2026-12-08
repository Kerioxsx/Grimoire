<script lang="ts">
  // A summoning circle with hand-drawn rune glyphs. Two rings turn in opposite directions.
  const glyphs = [
    "M0 -9 L0 9 M0 -9 L6 -3 M0 0 L-6 6",
    "M-6 -8 L6 8 M6 -8 L-6 8 M-6 0 L6 0",
    "M-5 -9 L-5 9 L5 3 L-5 -3",
    "M0 -9 L6 0 L0 9 L-6 0 Z M0 -4 L0 4",
    "M-6 9 L0 -9 L6 9 M-3 2 L3 2",
    "M-6 -9 L-6 9 M-6 -2 L5 -9 M-6 -2 L5 9",
    "M0 -9 L0 9 M-6 -5 L6 5 M6 -5 L-6 5",
    "M-6 -9 Q6 -9 6 0 Q6 9 -6 9 M-6 0 L3 0",
    "M-5 -9 L5 -9 L-5 9 L5 9",
    "M0 9 L0 -9 M-6 -9 L0 -3 L6 -9",
    "M-6 0 A6 6 0 1 0 6 0 A6 6 0 1 0 -6 0 M0 -9 L0 9",
    "M-6 9 L-6 -9 L6 -9 M-6 0 L4 0",
  ];
  const outer = glyphs.map((d, i) => ({ d, a: (i / glyphs.length) * 360 }));
  const inner = glyphs.slice(0, 8).map((d, i) => ({ d, a: (i / 8) * 360 + 22.5 }));
</script>

<svg viewBox="-260 -260 520 520" aria-hidden="true">
  <defs>
    <radialGradient id="rc-glow">
      <stop offset="0" stop-color="#8f5cff" stop-opacity="0.35" />
      <stop offset="0.6" stop-color="#8f5cff" stop-opacity="0.08" />
      <stop offset="1" stop-color="#8f5cff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <circle r="255" fill="url(#rc-glow)" />

  <g class="ring outer">
    <circle class="draw" r="236" pathLength="1" />
    <circle class="draw thin" r="214" pathLength="1" />
    {#each outer as g}
      <path class="glyph" d={g.d} transform="rotate({g.a}) translate(0 -225)" />
    {/each}
  </g>

  <g class="ring inner">
    <circle class="draw" r="176" pathLength="1" />
    <!-- seven-point star, drawn as one continuous line -->
    <path class="draw thin" pathLength="1"
      d="M0 -176 L137.6 109.7 L-171.6 -39.2 L76.4 158.6 L76.4 -158.6 L-171.6 39.2 L137.6 -109.7 Z" />
    {#each inner as g}
      <path class="glyph small" d={g.d} transform="rotate({g.a}) translate(0 -150) scale(0.8)" />
    {/each}
  </g>
</svg>

<style>
  svg { width: 100%; height: 100%; overflow: visible; }
  .ring { transform-box: fill-box; transform-origin: center; }
  .outer { animation: spin 90s linear infinite; }
  .inner { animation: spin 60s linear infinite reverse; }
  .draw {
    fill: none; stroke: var(--accent); stroke-width: 1.6; opacity: 0.55;
    stroke-dasharray: 1; stroke-dashoffset: 1;
    animation: draw 1.6s cubic-bezier(.6,.1,.3,1) forwards;
  }
  .draw.thin { stroke-width: 0.9; opacity: 0.4; animation-delay: 0.3s; }
  .inner .draw { animation-delay: 0.5s; }
  .inner .draw.thin { animation-delay: 0.8s; }
  .glyph {
    fill: none; stroke: var(--gold); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;
    opacity: 0; animation: glyph-in 0.6s 1.2s forwards, flicker 4s 2s ease-in-out infinite;
    filter: drop-shadow(0 0 3px rgba(244, 207, 115, 0.8));
  }
  .glyph.small { stroke: var(--accent); filter: drop-shadow(0 0 3px var(--accent-glow)); }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  @keyframes glyph-in { to { opacity: 0.85; } }
  @keyframes flicker { 0%, 100% { opacity: 0.85; } 50% { opacity: 0.45; } }
</style>
