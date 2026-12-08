<script lang="ts">
  // Quill's spellbook: an open tome with turning pages, a swaying ribbon and a sigil rising from it.
</script>

<svg viewBox="0 0 420 330" aria-hidden="true">
  <defs>
    <linearGradient id="sb-cover" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a2a8c" />
      <stop offset="1" stop-color="#26124f" />
    </linearGradient>
    <linearGradient id="sb-page-l" x1="0" x2="1">
      <stop offset="0" stop-color="#e6d3a8" />
      <stop offset="0.85" stop-color="#f6ead0" />
      <stop offset="1" stop-color="#cdb582" />
    </linearGradient>
    <linearGradient id="sb-page-r" x1="1" x2="0">
      <stop offset="0" stop-color="#e6d3a8" />
      <stop offset="0.85" stop-color="#f6ead0" />
      <stop offset="1" stop-color="#cdb582" />
    </linearGradient>
    <linearGradient id="sb-beam" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#d9c2ff" stop-opacity="0.75" />
      <stop offset="1" stop-color="#8f5cff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="sb-sigil-glow">
      <stop offset="0" stop-color="#fff2c8" stop-opacity="0.9" />
      <stop offset="0.4" stop-color="#f4cf73" stop-opacity="0.35" />
      <stop offset="1" stop-color="#f4cf73" stop-opacity="0" />
    </radialGradient>
    <filter id="sb-soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6" />
    </filter>
  </defs>

  <!-- light rising out of the pages -->
  <path class="beam" d="M150 205 L270 205 L320 10 L100 10 Z" fill="url(#sb-beam)" />

  <!-- floating sigil -->
  <g class="sigil">
    <circle r="46" fill="url(#sb-sigil-glow)" />
    <g class="sigil-spin">
      <circle r="24" fill="none" stroke="#f4cf73" stroke-width="1.4" />
      <circle r="30" fill="none" stroke="#f4cf73" stroke-width="0.7" stroke-dasharray="2 4" />
      <path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z"
        fill="#fff4d6" stroke="#f4cf73" stroke-width="1" stroke-linejoin="round" />
      <circle r="3.2" fill="#8f5cff" />
    </g>
  </g>

  <g class="tome">
    <!-- soft shadow -->
    <ellipse cx="210" cy="300" rx="170" ry="14" fill="#000" opacity="0.45" filter="url(#sb-soft)" />

    <!-- cover -->
    <path d="M22 196 Q20 186 30 184 L200 196 L220 196 L390 184 Q400 186 398 196 L392 290 Q390 300 378 298 L220 288 L200 288 L42 298 Q30 300 28 290 Z"
      fill="url(#sb-cover)" stroke="#c9952e" stroke-width="2" />
    <path d="M40 202 L196 212 M224 212 L380 202 M44 284 L196 276 M224 276 L376 284"
      stroke="#f4cf73" stroke-width="1" opacity="0.5" fill="none" />
    <!-- corner clasps -->
    <path d="M28 280 L46 296 L28 296 Z M392 280 L374 296 L392 296 Z" fill="#c9952e" />

    <!-- page stack edges -->
    <path d="M36 190 Q120 176 206 196 L206 280 Q120 264 40 280 Z" fill="#cdb582" />
    <path d="M384 190 Q300 176 214 196 L214 280 Q300 264 380 280 Z" fill="#cdb582" />
    <path d="M38 196 Q120 184 206 202 M38 204 Q120 192 206 210 M382 196 Q300 184 214 202 M382 204 Q300 192 214 210"
      stroke="#a88a52" stroke-width="0.7" fill="none" opacity="0.7" />

    <!-- open pages -->
    <path d="M44 184 Q120 158 210 182 L210 270 Q120 248 48 270 Z" fill="url(#sb-page-l)" />
    <path d="M376 184 Q300 158 210 182 L210 270 Q300 248 372 270 Z" fill="url(#sb-page-r)" />

    <!-- writing on the left page: a little diagram and lines of script -->
    <g stroke="#6b4a9c" stroke-linecap="round" fill="none" opacity="0.75">
      <circle cx="100" cy="206" r="15" stroke-width="1.2" />
      <path d="M100 191 L100 221 M85 206 L115 206 M90 196 L110 216" stroke-width="0.8" />
      <path d="M128 196 Q150 192 186 196 M128 204 Q150 200 180 204 M128 212 Q150 208 188 212" stroke-width="1.4" />
      <path d="M66 234 Q120 222 192 234 M66 242 Q120 230 186 242 M66 250 Q120 238 170 250" stroke-width="1.4" />
    </g>
    <!-- writing on the right page -->
    <g stroke="#6b4a9c" stroke-linecap="round" fill="none" opacity="0.75">
      <path d="M232 194 Q290 182 352 196 M232 202 Q290 190 346 204 M232 210 Q290 198 354 212" stroke-width="1.4" />
      <rect x="300" y="222" width="34" height="42" rx="3" stroke-width="1.2" transform="rotate(-4 317 243)" />
      <path d="M306 230 L328 228 M310 250 L322 238 L330 252" stroke-width="0.9" />
      <path d="M232 230 Q260 222 288 232 M232 240 Q260 232 284 242 M232 250 Q260 242 288 252" stroke-width="1.4" />
    </g>

    <!-- spine shadow -->
    <path d="M200 182 Q210 186 220 182 L220 270 Q210 274 200 270 Z" fill="#7a5a2a" opacity="0.25" />

    <!-- turning pages, each one swings from right to left over the spine -->
    {#each [0, 1, 2] as i}
      <g class="flip" style="animation-delay: {1.8 + i * 1.6}s">
        <path d="M376 184 Q300 158 210 182 L210 270 Q300 248 372 270 Z" fill="#f6ead0" stroke="#cdb582" stroke-width="0.8" />
        <path d="M232 202 Q290 190 346 204 M232 214 Q290 202 340 216 M232 226 Q290 214 350 228"
          stroke="#6b4a9c" stroke-width="1.2" fill="none" opacity="0.5" stroke-linecap="round" />
      </g>
    {/each}

    <!-- ribbon bookmark -->
    <path class="ribbon" d="M206 192 Q204 240 196 300 L188 318 L198 312 L206 322 L208 300 Q214 240 212 192 Z" fill="#c23b6b" />
  </g>
</svg>

<style>
  svg { width: 100%; height: 100%; overflow: visible; }
  .tome { animation: bob 5s ease-in-out infinite; transform-box: view-box; }
  .beam {
    transform-box: view-box; transform-origin: 210px 205px;
    animation: beam 3.2s ease-in-out infinite; mix-blend-mode: screen;
  }
  .sigil { transform: translate(210px, 92px); animation: rise 5s ease-in-out infinite; }
  .sigil-spin { animation: spin 14s linear infinite; }
  .flip {
    transform-box: view-box; transform-origin: 210px 226px;
    animation: flip 4.8s cubic-bezier(.55,.05,.35,1) infinite;
    opacity: 0;
  }
  .ribbon { transform-box: view-box; transform-origin: 209px 192px; animation: sway 4s ease-in-out infinite; }

  @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes rise { 0%, 100% { transform: translate(210px, 92px); } 50% { transform: translate(210px, 78px); } }
  @keyframes spin { to { rotate: 360deg; } }
  @keyframes beam { 0%, 100% { opacity: 0.55; transform: scaleX(1); } 50% { opacity: 0.95; transform: scaleX(1.08); } }
  @keyframes sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(4deg); } }
  @keyframes flip {
    0% { opacity: 1; transform: perspective(900px) rotateY(0deg); filter: brightness(1); }
    25% { filter: brightness(0.82); }
    33% { opacity: 1; transform: perspective(900px) rotateY(-180deg); filter: brightness(1); }
    34%, 100% { opacity: 0; transform: perspective(900px) rotateY(-180deg); }
  }
</style>
