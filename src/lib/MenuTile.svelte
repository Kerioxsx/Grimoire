<script lang="ts">
  import Icons from "./art/Icons.svelte";

  let { icon, title, blurb, index }: {
    icon: "collection" | "scan" | "decks" | "rules"; title: string; blurb: string; index: number;
  } = $props();

  let el: HTMLButtonElement;
  let tilt = $state({ x: 0, y: 0, mx: 50, my: 50 });

  function move(e: PointerEvent) {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    tilt = { x: (0.5 - py) * 10, y: (px - 0.5) * 12, mx: px * 100, my: py * 100 };
  }
  function leave() { tilt = { x: 0, y: 0, mx: 50, my: 50 }; }
</script>

<button
  bind:this={el}
  class="tile"
  style="--i: {index}; --delay: {1.4 + index * 0.12}s; --rx: {tilt.x}deg; --ry: {tilt.y}deg; --mx: {tilt.mx}%; --my: {tilt.my}%"
  onpointermove={move}
  onpointerleave={leave}
  title="Coming in a later step"
>
  <span class="shine"></span>
  <span class="icon"><Icons name={icon} /></span>
  <span class="title">{title}</span>
  <span class="blurb">{blurb}</span>
  <span class="soon">Soon</span>
</button>

<style>
  .tile {
    position: relative; overflow: hidden; cursor: pointer;
    display: grid; justify-items: center; gap: 0.35rem;
    padding: 1.1rem 1rem 1rem; width: 170px;
    background: linear-gradient(160deg, rgba(60, 34, 120, 0.75), rgba(24, 12, 52, 0.85));
    border: 1px solid rgba(183, 139, 255, 0.35); border-radius: var(--radius);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transform: perspective(700px) rotateX(var(--rx)) rotateY(var(--ry));
    transition: transform var(--speed) ease-out, border-color var(--speed), box-shadow var(--speed);
    opacity: 0; animation: tile-in 0.55s cubic-bezier(.2,.8,.2,1.2) var(--delay) forwards;
  }
  .tile:hover {
    border-color: var(--gold);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), 0 0 28px var(--accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }
  .tile:active { transform: perspective(700px) rotateX(var(--rx)) rotateY(var(--ry)) scale(0.97); }
  .tile:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
  .shine {
    position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity var(--speed);
    background: radial-gradient(circle at var(--mx) var(--my), rgba(244, 207, 115, 0.25), transparent 55%);
  }
  .tile:hover .shine { opacity: 1; }
  .icon { width: 58px; height: 58px; color: var(--accent); transition: color var(--speed), transform var(--speed); }
  .tile:hover .icon { color: #e3d2ff; transform: translateY(-3px) scale(1.06); filter: drop-shadow(0 0 8px var(--accent-glow)); }
  .title { font-family: var(--font-display); font-size: 1.15rem; letter-spacing: 0.06em; color: var(--ink); }
  .blurb { font-size: 0.78rem; color: var(--ink-dim); line-height: 1.3; text-align: center; }
  .soon {
    position: absolute; top: 10px; right: -26px; transform: rotate(40deg);
    background: var(--gold-deep); color: #2a1600; font-size: 0.6rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase; padding: 2px 28px;
  }
  @keyframes tile-in {
    from { opacity: 0; transform: perspective(700px) translateY(30px) rotateX(25deg); }
    to { opacity: 1; transform: perspective(700px) rotateX(var(--rx)) rotateY(var(--ry)); }
  }
</style>
