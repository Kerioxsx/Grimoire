<script lang="ts">
  // Hand-drawn menu icons. Every stroke draws itself in when the tile appears.
  let { name }: { name: "collection" | "scan" | "decks" | "rules" } = $props();
</script>

<svg viewBox="0 0 64 64" aria-hidden="true">
  {#if name === "collection"}
    <!-- a binder holding a card -->
    <path pathLength="1" d="M14 10 H48 Q52 10 52 14 V52 Q52 56 48 56 H14 Z" />
    <path pathLength="1" d="M14 10 V56 M9 18 H19 M9 33 H19 M9 48 H19" />
    <path pathLength="1" d="M25 18 H44 V46 H25 Z" />
    <path pathLength="1" d="M34.5 24 L37 30 L43 32 L37 34 L34.5 40 L32 34 L26 32 L32 30 Z" class="fill" />
  {:else if name === "scan"}
    <!-- a phone framing a card -->
    <path pathLength="1" d="M20 6 H44 Q48 6 48 10 V54 Q48 58 44 58 H20 Q16 58 16 54 V10 Q16 6 20 6 Z" />
    <path pathLength="1" d="M28 52 H36" />
    <path pathLength="1" d="M23 18 V14 H27 M37 14 H41 V18 M41 40 V44 H37 M27 44 H23 V40" />
    <path pathLength="1" d="M27 19 H37 V39 H27 Z" />
    <path pathLength="1" d="M21 29 H43" class="laser" />
  {:else if name === "decks"}
    <!-- three cards fanned in a hand -->
    <path pathLength="1" d="M10 22 L28 16 L36 46 L18 52 Z" />
    <path pathLength="1" d="M23 14 H41 V46 H23 Z" />
    <path pathLength="1" d="M36 16 L54 22 L46 52 L28 46 Z" />
    <path pathLength="1" d="M32 24 L35 30 L32 36 L29 30 Z" class="fill" />
  {:else}
    <!-- an unrolled scroll with a seal -->
    <path pathLength="1" d="M16 12 H46 Q52 12 52 18 Q52 24 46 24 H44 V50 Q44 56 38 56 H12 Q6 56 6 50 Q6 44 12 44 H16 Z" />
    <path pathLength="1" d="M16 44 V18 Q16 12 22 12 M44 24 H22" />
    <path pathLength="1" d="M22 30 H38 M22 36 H34" />
    <circle pathLength="1" cx="28" cy="48" r="4" class="fill" />
  {/if}
</svg>

<style>
  svg { width: 100%; height: 100%; overflow: visible; }
  path, circle {
    fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
    stroke-dasharray: 1; stroke-dashoffset: 1;
    animation: draw 0.9s cubic-bezier(.6,.1,.3,1) var(--delay, 0s) forwards;
  }
  .fill { fill: var(--gold); fill-opacity: 0; stroke: var(--gold); animation: draw 0.9s var(--delay, 0s) forwards, fill-in 0.4s calc(var(--delay, 0s) + 0.7s) forwards; }
  .laser { stroke: #ff6fa8; opacity: 0.9; animation: draw 0.6s var(--delay, 0s) forwards, scan 2.4s calc(var(--delay, 0s) + 1s) ease-in-out infinite; }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  @keyframes fill-in { to { fill-opacity: 1; } }
  @keyframes scan { 0%, 100% { transform: translateY(-9px); } 50% { transform: translateY(9px); } }
</style>
