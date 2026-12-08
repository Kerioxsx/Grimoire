<script lang="ts">
  // Twinkling stars plus embers that drift up from the spellbook.
  import { motion } from "../motion.svelte";

  let canvas: HTMLCanvasElement;

  type Star = { x: number; y: number; r: number; phase: number; speed: number };
  type Ember = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; gold: boolean };

  $effect(() => {
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now();
    let stars: Star[] = [];
    const embers: Ember[] = [];
    const reduced = motion.reduced;

    function resize() {
      dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.6,
      }));
    }

    function spawn() {
      const gold = Math.random() < 0.3;
      embers.push({
        x: w / 2 + (Math.random() - 0.5) * Math.min(260, w * 0.3),
        y: h * 0.52 + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * 14,
        vy: -(18 + Math.random() * 34),
        life: 0, max: 3 + Math.random() * 4,
        r: 0.8 + Math.random() * 2, gold,
      });
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const a = reduced ? 0.6 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = "#e9dcff";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.r > 1.1) { // little cross sparkle on the brightest stars
          ctx.globalAlpha = a * 0.5;
          ctx.fillRect(s.x - s.r * 3, s.y - 0.3, s.r * 6, 0.6);
          ctx.fillRect(s.x - 0.3, s.y - s.r * 3, 0.6, s.r * 6);
        }
      }

      if (!reduced) {
        if (Math.random() < dt * 14) spawn();
        ctx.globalCompositeOperation = "lighter";
        for (let i = embers.length - 1; i >= 0; i--) {
          const e = embers[i];
          e.life += dt;
          if (e.life > e.max) { embers.splice(i, 1); continue; }
          e.x += (e.vx + Math.sin(t * 2 + e.y * 0.02) * 10) * dt;
          e.y += e.vy * dt;
          const k = e.life / e.max;
          const a = Math.sin(Math.PI * k) * 0.9;
          const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 5);
          const c = e.gold ? "244,207,115" : "183,139,255";
          g.addColorStop(0, `rgba(${c},${a})`);
          g.addColorStop(1, `rgba(${c},0)`);
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  });
</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
