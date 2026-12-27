/* ==========================================================================
   RecDiary · illustrations.js
   Ilustraciones SVG originales para cada capítulo del diario.
   Cada una se anima con las clases definidas en css/art.css.
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */

  function seeded(seed) {
    let state = seed;
    return function () {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
  }

  function sparkle(x, y, r) {
    return `M${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z`;
  }

  function starField(count, maxY, seed) {
    const random = seeded(seed);
    let out = "";
    for (let i = 0; i < count; i++) {
      const x = (random() * 320).toFixed(1);
      const y = (random() * maxY).toFixed(1);
      const r = (0.5 + random() * 1.15).toFixed(2);
      const opacity = (0.45 + random() * 0.5).toFixed(2);
      const color = ["#ffffff", "#cfe0ff", "#ffe9c4"][i % 3];
      if (i % 3 === 0) {
        const delay = (random() * 4).toFixed(2);
        out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}" class="art-twinkle" style="animation-delay:-${delay}s"/>`;
      } else {
        out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
      }
    }
    return out;
  }

  function bookSpines(x, baseY, widths, colors, maxHeight, seed) {
    let cursor = x;
    let out = "";
    widths.forEach(function (width, index) {
      const height = maxHeight - ((index * 7 + seed * 3) % 9);
      const color = colors[(index + seed) % colors.length];
      out += `<rect x="${cursor}" y="${baseY - height}" width="${width - 1.5}" height="${height}" rx="1" fill="${color}"/>`;
      out += `<rect x="${cursor + 1.4}" y="${baseY - height + 4}" width="${width - 4.4}" height="1.5" rx=".7" fill="#ffe4b2" opacity=".38"/>`;
      if (width >= 10) {
        out += `<rect x="${(cursor + width / 2 - 1.6).toFixed(1)}" y="${baseY - height + 9}" width="2.4" height="${Math.max(4, Math.round(height * 0.32))}" rx="1" fill="#140c18" opacity=".3"/>`;
      }
      cursor += width;
    });
    return out;
  }

  /* ------------------------------------------------------------------------
     1 · Bosque de los Susurros
     ------------------------------------------------------------------------ */

  function artBosque() {
    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.bosque}">
  <defs>
    <linearGradient id="bos-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9e6d4"/>
      <stop offset=".55" stop-color="#f6ecc6"/>
      <stop offset="1" stop-color="#f6d9a8"/>
    </linearGradient>
    <radialGradient id="bos-sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff9e0"/>
      <stop offset=".45" stop-color="#ffdc86"/>
      <stop offset="1" stop-color="#ffd77a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bos-haze" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f9efc8" stop-opacity="0"/>
      <stop offset="1" stop-color="#f9efc8" stop-opacity=".75"/>
    </linearGradient>
  </defs>
  <rect width="320" height="240" fill="url(#bos-sky)"/>
  <circle cx="238" cy="56" r="62" fill="url(#bos-sun)" opacity=".9"/>
  <circle cx="238" cy="56" r="21" fill="#fff4c8"/>
  <g opacity=".26" fill="#fff6d5">
    <path d="M238 56 L120 240 L168 240 Z"/>
    <path d="M238 56 L200 240 L232 240 Z"/>
    <path d="M238 56 L268 240 L320 240 Z"/>
  </g>
  <path d="M0 152 C 44 128, 92 142, 138 134 S 222 112, 320 142 L320 240 L0 240 Z" fill="#b3d4bd" opacity=".8"/>
  <g opacity=".9">
    <path d="M18 176 L32 132 L46 176 Z" fill="#7fb59c"/>
    <path d="M50 178 L66 126 L82 178 Z" fill="#6ea892"/>
    <path d="M88 176 L101 140 L114 176 Z" fill="#82b9a0"/>
    <path d="M118 180 L133 134 L148 180 Z" fill="#6aa38d"/>
    <path d="M186 178 L199 138 L212 178 Z" fill="#79b199"/>
    <path d="M214 176 L230 128 L246 176 Z" fill="#63a08a"/>
    <path d="M250 178 L264 140 L278 178 Z" fill="#7cb49b"/>
    <path d="M282 180 L296 132 L310 180 Z" fill="#69a590"/>
  </g>
  <rect y="150" width="320" height="90" fill="url(#bos-haze)"/>
  <path d="M0 190 C 62 178, 118 196, 176 188 S 268 180, 320 194 L320 240 L0 240 Z" fill="#4d8a73"/>
  <path d="M0 214 C 78 202, 150 220, 222 212 S 286 208, 320 214 L320 240 L0 240 Z" fill="#356b5d"/>
  <path d="M144 240 C 136 224, 166 212, 158 196 C 152 184, 170 178, 174 168 L187 168 C 184 180, 170 186, 178 198 C 187 212, 170 226, 180 240 Z" fill="#f1d9a7"/>
  <path d="M154 240 C 150 226, 172 212, 164 198 C 160 190, 170 182, 176 174 L181 174 C 176 184, 168 190, 174 200 C 180 214, 166 228, 172 240 Z" fill="#e2c48d" opacity=".6"/>
  <path d="M0 240 C 10 190, 8 132, 22 82 L46 86 C 36 136, 40 192, 56 240 Z" fill="#284f4b"/>
  <g fill="#1f4a46">
    <circle cx="20" cy="44" r="38"/>
    <circle cx="62" cy="34" r="30"/>
    <circle cx="70" cy="70" r="26"/>
  </g>
  <g fill="#2f665b" opacity=".9">
    <circle cx="34" cy="34" r="20"/>
    <circle cx="8" cy="74" r="24"/>
  </g>
  <g fill="#4f8d76" opacity=".55">
    <circle cx="42" cy="24" r="9"/>
    <circle cx="18" cy="56" r="7"/>
    <circle cx="72" cy="54" r="8"/>
  </g>
  <path d="M320 240 C 304 192, 310 122, 288 72 L264 80 C 282 128, 276 192, 258 240 Z" fill="#234a4b"/>
  <g fill="#1c4346">
    <circle cx="300" cy="40" r="36"/>
    <circle cx="262" cy="36" r="28"/>
    <circle cx="256" cy="72" r="24"/>
  </g>
  <g fill="#2c5f5b" opacity=".9">
    <circle cx="288" cy="30" r="18"/>
    <circle cx="312" cy="72" r="22"/>
  </g>
  <g fill="#4a8874" opacity=".5">
    <circle cx="278" cy="24" r="8"/>
    <circle cx="258" cy="54" r="7"/>
  </g>
  <g stroke="#214f48" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8">
    <path d="M70 224 q3 -12 8 -16"/>
    <path d="M78 226 q1 -10 6 -14"/>
    <path d="M236 222 q-3 -10 -8 -14"/>
    <path d="M244 224 q0 -9 -5 -13"/>
    <path d="M126 208 q2 -8 6 -11"/>
    <path d="M206 204 q-2 -8 -6 -10"/>
  </g>
  <g fill="#f3c9a0">
    <circle cx="88" cy="220" r="2.2"/>
    <circle cx="250" cy="214" r="2.2"/>
    <circle cx="120" cy="230" r="1.8"/>
  </g>
  <g fill="#ffe58c" opacity=".26" class="art-twinkle">
    <circle cx="96" cy="140" r="9"/>
    <circle cx="196" cy="108" r="8"/>
    <circle cx="222" cy="150" r="8"/>
    <circle cx="136" cy="92" r="7"/>
  </g>
  <g fill="#fff0a8" class="art-twinkle">
    <circle cx="96" cy="140" r="2.6"/>
    <circle cx="196" cy="108" r="2.2"/>
    <circle cx="134" cy="92" r="1.8"/>
  </g>
  <g fill="#ffe58c" class="art-twinkle art-twinkle--slow" style="animation-delay:-1.4s">
    <circle cx="222" cy="150" r="2.4"/>
    <circle cx="150" cy="156" r="1.7"/>
    <circle cx="110" cy="116" r="1.5"/>
  </g>
  <g class="art-drift">
    <ellipse cx="156" cy="102" rx="3" ry="1.6" fill="#e6b86e" transform="rotate(-28 156 102)"/>
    <ellipse cx="180" cy="138" rx="2.6" ry="1.4" fill="#d9a55e" transform="rotate(22 180 138)"/>
  </g>
  <g class="art-drift" style="animation-delay:-3.2s">
    <ellipse cx="118" cy="64" rx="2.6" ry="1.4" fill="#c98d52" transform="rotate(40 118 64)"/>
  </g>
</svg>`;
  }

  /* ------------------------------------------------------------------------
     2 · Colina del Faro
     ------------------------------------------------------------------------ */

  function artViento() {
    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.viento}">
  <defs>
    <linearGradient id="vie-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bcd9ea"/>
      <stop offset=".55" stop-color="#e9e6d2"/>
      <stop offset="1" stop-color="#f8dfc0"/>
    </linearGradient>
    <linearGradient id="vie-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fb0c4"/>
      <stop offset="1" stop-color="#447a95"/>
    </linearGradient>
    <radialGradient id="vie-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/>
      <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vie-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fbd93"/>
      <stop offset="1" stop-color="#4d8068"/>
    </linearGradient>
  </defs>
  <rect width="320" height="240" fill="url(#vie-sky)"/>
  <rect y="164" width="320" height="76" fill="url(#vie-sea)"/>
  <g stroke="#d5ecf2" stroke-width="1.6" stroke-linecap="round" opacity=".55" fill="none">
    <path d="M196 182 q8 -4 16 0 t16 0 t16 0"/>
    <path d="M244 196 q8 -4 16 0 t16 0 t16 0"/>
    <path d="M214 212 q8 -4 16 0 t16 0 t16 0"/>
    <path d="M280 176 q8 -4 16 0 t16 0"/>
  </g>
  <g fill="#ffffff" opacity=".86" class="art-cloud">
    <g transform="translate(38 34)">
      <ellipse cx="0" cy="0" rx="32" ry="12"/>
      <ellipse cx="-14" cy="-6" rx="18" ry="12"/>
      <ellipse cx="14" cy="-7" rx="20" ry="13"/>
    </g>
    <g opacity=".75" transform="translate(226 28) scale(.8)">
      <ellipse cx="0" cy="0" rx="30" ry="11"/>
      <ellipse cx="-10" cy="-6" rx="16" ry="11"/>
      <ellipse cx="12" cy="-6" rx="18" ry="12"/>
    </g>
  </g>
  <g>
    <circle cx="78" cy="94" r="44" fill="url(#vie-glow)" class="art-pulse"/>
    <path d="M88 92 L184 66 L184 122 Z" fill="#fff0b8" opacity=".32" class="art-pulse"/>
    <path d="M65 196 L71 112 H89 L95 196 Z" fill="#f8f0e0"/>
    <path d="M70 130 H90 L92 150 H68 Z" fill="#c65a45"/>
    <path d="M67 168 H93 L94 186 H66 Z" fill="#c65a45"/>
    <path d="M66 112 H94 V104 H66 Z" fill="#3e5368"/>
    <rect x="72" y="84" width="16" height="20" fill="#ffe38e" stroke="#3e5368" stroke-width="2.2"/>
    <path d="M70 84 L80 68 L90 84 Z" fill="#3e5368"/>
    <rect x="76" y="190" width="8" height="10" rx="1" fill="#6b4a35"/>
  </g>
  <path d="M0 240 L0 178 C 56 148, 138 158, 196 186 C 238 205, 284 204, 320 192 L320 240 Z" fill="url(#vie-hill)"/>
  <path d="M0 240 L0 206 C 70 188, 150 206, 220 222 C 260 231, 296 230, 320 224 L320 240 Z" fill="#3f6e5d" opacity=".72"/>
  <g stroke="#2f5e52" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75">
    <path d="M30 214 q3 -10 8 -13"/>
    <path d="M38 216 q1 -8 5 -11"/>
    <path d="M130 200 q2 -9 7 -12"/>
    <path d="M250 214 q-2 -8 -6 -10"/>
  </g>
  <g fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".78">
    <path d="M8 70 C 58 46, 102 86, 150 64" class="art-dash"/>
    <path d="M92 108 C 132 88, 168 112, 212 88" class="art-dash" style="animation-delay:-2s"/>
    <path d="M188 58 C 226 42, 262 58, 300 40" class="art-dash" style="animation-delay:-3.4s"/>
  </g>
  <g class="art-boat">
    <g transform="translate(176 122) rotate(-13)">
      <path d="M-30 12 L30 12 L18 27 L-18 27 Z" fill="#fffaf0" stroke="#b9a480" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M-2 12 L-2 -14 L-22 12 Z" fill="#fffdf7" stroke="#b9a480" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M2 12 L2 -6 L18 12 Z" fill="#f1e3c8" stroke="#b9a480" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M0 -14 L0 12" stroke="#b9a480" stroke-width="1.4"/>
      <circle cx="0" cy="16" r="3.4" fill="#c65a45"/>
      <path d="M-1.6 16.4 L0 18.4 L2.2 15.6" fill="none" stroke="#ffe4c4" stroke-width="1" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".65">
      <path d="M124 128 C 134 120, 144 132, 152 124"/>
      <path d="M116 144 C 124 138, 132 146, 140 139"/>
    </g>
  </g>
  <g fill="none" stroke="#3e5368" stroke-width="1.6" stroke-linecap="round" opacity=".75">
    <path d="M232 92 q6 -6 11 0 q5 -6 11 0"/>
    <path d="M258 104 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <g fill="#fff6d8" class="art-drift" opacity=".85">
    <circle cx="146" cy="86" r="1.6"/>
    <circle cx="228" cy="120" r="1.4"/>
  </g>
</svg>`;
  }

  /* ------------------------------------------------------------------------
     3 · Biblioteca Vieja
     ------------------------------------------------------------------------ */

  function artBiblioteca() {
    const palette = ["#b5523b", "#3f7a74", "#c19240", "#6d5a9c", "#a44a5e", "#4a6b9a", "#d08a4a", "#5d8a6a"];
    const leftWidths = [9, 11, 8, 12, 7, 10, 9, 7, 9];
    const rightWidths = [10, 8, 11, 7, 12, 9, 8, 10, 7];
    const shelves = [76, 124, 172, 212];

    let booksLeft = "";
    let booksRight = "";
    shelves.forEach(function (shelfY, row) {
      booksLeft += bookSpines(15, shelfY, leftWidths, palette, 30, row + 1);
      booksRight += bookSpines(223, shelfY, rightWidths, palette, 30, row + 4);
    });

    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.biblioteca}">
  <defs>
    <linearGradient id="bib-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c2140"/>
      <stop offset=".6" stop-color="#472d46"/>
      <stop offset="1" stop-color="#35213a"/>
    </linearGradient>
    <linearGradient id="bib-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#141d4d"/>
      <stop offset=".6" stop-color="#3c3678"/>
      <stop offset="1" stop-color="#68498a"/>
    </linearGradient>
    <radialGradient id="bib-lamp" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe2a0" stop-opacity=".95"/>
      <stop offset=".55" stop-color="#ffcf7a" stop-opacity=".35"/>
      <stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bib-bookglow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/>
      <stop offset=".55" stop-color="#ffd98a" stop-opacity=".4"/>
      <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bib-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d2632"/>
      <stop offset="1" stop-color="#1e1322"/>
    </linearGradient>
  </defs>
  <rect width="320" height="240" fill="url(#bib-wall)"/>
  <!-- Ventana arqueada -->
  <path d="M126 178 V86 A34 34 0 0 1 194 86 V178 Z" fill="url(#bib-sky)"/>
  <path d="M150 78 A10 10 0 1 0 150 98 A8 8 0 1 1 150 78 Z" fill="#f7efcf"/>
  <g fill="#f1ecd8">
    <circle cx="174" cy="82" r="1.3" class="art-twinkle"/>
    <circle cx="182" cy="104" r="1" class="art-twinkle" style="animation-delay:-1.2s"/>
    <circle cx="138" cy="118" r="1.2" class="art-twinkle" style="animation-delay:-2s"/>
    <circle cx="172" cy="126" r="1" class="art-twinkle" style="animation-delay:-.6s"/>
    <circle cx="142" cy="72" r=".9"/>
    <circle cx="186" cy="70" r=".8"/>
  </g>
  <path d="M160 52 V178 M126 112 H194" stroke="#6d452f" stroke-width="3"/>
  <path d="M126 178 V86 A34 34 0 0 1 194 86 V178 Z" fill="none" stroke="#8a5a3a" stroke-width="5"/>
  <!-- Estantería izquierda -->
  <rect x="8" y="36" width="98" height="192" rx="3" fill="#5a382b"/>
  <rect x="14" y="42" width="86" height="180" fill="#38212e"/>
  ${booksLeft}
  <g fill="#7b5236">
    <rect x="11" y="76" width="92" height="5" rx="1.5"/>
    <rect x="11" y="124" width="92" height="5" rx="1.5"/>
    <rect x="11" y="172" width="92" height="5" rx="1.5"/>
    <rect x="11" y="212" width="92" height="5" rx="1.5"/>
  </g>
  <!-- Estantería derecha -->
  <rect x="214" y="36" width="98" height="192" rx="3" fill="#5a382b"/>
  <rect x="220" y="42" width="86" height="180" fill="#38212e"/>
  ${booksRight}
  <g fill="#7b5236">
    <rect x="217" y="76" width="92" height="5" rx="1.5"/>
    <rect x="217" y="124" width="92" height="5" rx="1.5"/>
    <rect x="217" y="172" width="92" height="5" rx="1.5"/>
    <rect x="217" y="212" width="92" height="5" rx="1.5"/>
  </g>
  <!-- Suelo -->
  <rect y="224" width="320" height="16" fill="url(#bib-floor)"/>
  <path d="M0 224 H320" stroke="#6d452f" stroke-width="1.5" opacity=".7"/>
  <!-- Lámpara colgante -->
  <g class="art-lamp">
    <line x1="160" y1="0" x2="160" y2="22" stroke="#1d1220" stroke-width="2"/>
    <path d="M149 36 L171 36 L166 22 L154 22 Z" fill="#c9963e" stroke="#8f6a2c" stroke-width="1.4"/>
    <circle cx="160" cy="38" r="3" fill="#fff1bf"/>
  </g>
  <circle cx="160" cy="48" r="36" fill="url(#bib-lamp)" class="art-pulse"/>
  <!-- Escalera -->
  <g stroke="#7b5236" stroke-width="3.4" stroke-linecap="round">
    <line x1="232" y1="230" x2="262" y2="100"/>
    <line x1="248" y1="230" x2="276" y2="104"/>
    <line x1="235.6" y1="214.4" x2="251.4" y2="214.9"/>
    <line x1="240.4" y1="193.6" x2="255.8" y2="194.7"/>
    <line x1="245.2" y1="172.8" x2="260.3" y2="174.6"/>
    <line x1="250" y1="152" x2="264.8" y2="154.4"/>
    <line x1="254.8" y1="131.2" x2="269.3" y2="134.2"/>
  </g>
  <!-- Libro flotante -->
  <ellipse cx="160" cy="150" rx="54" ry="44" fill="url(#bib-bookglow)" class="art-pulse"/>
  <g class="art-float">
    <path d="M160 166 C 147 157 131 155 117 159 V 133 C 131 129 147 131 160 140 Z" fill="#fff5df" stroke="#c2ab82" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M160 166 C 173 157 189 155 203 159 V 133 C 189 129 173 131 160 140 Z" fill="#fffaf0" stroke="#c2ab82" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M160 140 V166" stroke="#b39c78" stroke-width="1.5"/>
    <g fill="none" stroke="#7b6a58" stroke-width="1.2" stroke-linecap="round" opacity=".55">
      <path d="M126 138 q12 -1 24 4"/>
      <path d="M126 144 q12 -1 24 4"/>
      <path d="M126 150 q10 -1 20 4"/>
      <path d="M170 142 q12 -5 24 -4"/>
      <path d="M170 148 q12 -5 24 -4"/>
      <path d="M170 154 q10 -4 20 -4"/>
    </g>
    <path d="M126 134 q10 -1 20 2" fill="none" stroke="#c19240" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M174 136 q10 -3 20 -2" fill="none" stroke="#c19240" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <!-- Destellos -->
  <g fill="#ffe7a1">
    <path d="${sparkle(132, 112, 5)}" class="art-twinkle"/>
    <path d="${sparkle(188, 104, 4)}" class="art-twinkle" style="animation-delay:-1.1s"/>
    <path d="${sparkle(146, 92, 3)}" class="art-twinkle" style="animation-delay:-2.2s"/>
    <path d="${sparkle(178, 86, 3.2)}" class="art-twinkle art-twinkle--slow" style="animation-delay:-.5s"/>
    <path d="${sparkle(120, 100, 2.4)}" class="art-twinkle" style="animation-delay:-1.8s"/>
  </g>
  <g fill="#ffd98a">
    <circle cx="102" cy="112" r="1.4" class="art-twinkle" style="animation-delay:-.8s"/>
    <circle cx="214" cy="118" r="1.5" class="art-twinkle" style="animation-delay:-1.6s"/>
    <circle cx="200" cy="88" r="1.2" class="art-twinkle"/>
    <circle cx="112" cy="140" r="1.2" class="art-twinkle" style="animation-delay:-2.4s"/>
  </g>
</svg>`;
  }

  /* ------------------------------------------------------------------------
     4 · Pueblo de Papel
     ------------------------------------------------------------------------ */

  function artFarolillos() {
    const random = seeded(42);

    const houses = [
      { x: -6, y: 196, w: 36, h: 44, roof: 16, color: "#241a44", win: 2 },
      { x: 28, y: 182, w: 38, h: 58, roof: 20, color: "#2d2152", win: 2 },
      { x: 64, y: 200, w: 30, h: 40, roof: 14, color: "#35275e", win: 1 },
      { x: 92, y: 172, w: 42, h: 68, roof: 24, color: "#2a1e4e", win: 2 },
      { x: 158, y: 190, w: 40, h: 50, roof: 18, color: "#281c4a", win: 2 },
      { x: 196, y: 176, w: 36, h: 64, roof: 20, color: "#312356", win: 2 },
      { x: 230, y: 196, w: 34, h: 44, roof: 15, color: "#261b47", win: 1 },
      { x: 262, y: 180, w: 40, h: 60, roof: 22, color: "#2e2153", win: 2 },
      { x: 300, y: 192, w: 28, h: 48, roof: 14, color: "#251b46", win: 1 }
    ];

    let town = "";
    houses.forEach(function (h, index) {
      town += `<rect x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" fill="${h.color}"/>`;
      town += `<path d="M${h.x - 4} ${h.y + 1} L${h.x + h.w / 2} ${h.y - h.roof} L${h.x + h.w + 4} ${h.y + 1} Z" fill="${h.color}"/>`;
      town += `<path d="M${h.x - 4} ${h.y + 1} L${h.x + h.w / 2} ${h.y - h.roof}" stroke="#4b3a7a" stroke-width="1" opacity=".5" fill="none"/>`;
      const cols = h.win;
      for (let c = 0; c < cols; c++) {
        const wx = h.x + (h.w * (c + 0.5)) / cols - 3.5;
        const wy = h.y + 12 + ((index + c) % 2) * 14;
        const lit = (index + c) % 4 !== 3;
        const delay = (-random() * 3).toFixed(2);
        town += `<rect x="${wx.toFixed(1)}" y="${wy}" width="7" height="9" rx="1.2" fill="${lit ? "#ffd27a" : "#1b1438"}"${lit ? ` class="art-flicker" style="animation-delay:${delay}s"` : ""}/>`;
        if (lit && h.win === 2) {
          town += `<rect x="${(wx - 5).toFixed(1)}" y="${wy - 1}" width="17" height="11" rx="3" fill="#ffcf7a" opacity=".14"/>`;
        }
      }
    });

    // Torre de la iglesia
    town += `
      <rect x="134" y="162" width="26" height="78" fill="#33245a"/>
      <path d="M130 163 L147 128 L164 163 Z" fill="#33245a"/>
      <path d="M147 128 V118" stroke="#ffd27a" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="147" cy="116" r="2.2" fill="#ffe9b0" class="art-twinkle"/>
      <path d="M142 172 a5 5 0 0 1 10 0 v12 h-10 Z" fill="#ffd27a" class="art-flicker"/>
      <circle cx="147" cy="206" r="6.5" fill="#ffe9b0" stroke="#1c1538" stroke-width="1.6"/>
      <path d="M147 202 V206 L150 208" stroke="#5b3a2a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    `;

    // Guirnalda de farolillos
    const stringPoints = [
      [24, 87], [65, 97], [106, 103], [146, 106],
      [187, 104], [228, 99], [269, 90], [306, 79]
    ];
    const lanternColors = ["#ffc56e", "#ff9d6c", "#ffe08a", "#f78d8d"];
    let stringLanterns = "";
    stringPoints.forEach(function (point, index) {
      const [x, y] = point;
      const color = lanternColors[index % lanternColors.length];
      const delay = (-index * 0.55).toFixed(2);
      stringLanterns += `
        <g class="art-sway" style="animation-delay:${delay}s">
          <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}" stroke="#1a1436" stroke-width="1.4"/>
          <circle cx="${x}" cy="${y + 16}" r="15" fill="url(#far-glow)" opacity=".75"/>
          <ellipse cx="${x}" cy="${y + 16}" rx="6.8" ry="8.6" fill="${color}"/>
          <rect x="${x - 3.4}" y="${y + 7.4}" width="6.8" height="2.6" rx="1" fill="#7a3a2a"/>
          <rect x="${x - 3.4}" y="${y + 23.6}" width="6.8" height="2.2" rx="1" fill="#7a3a2a"/>
          <line x1="${x}" y1="${y + 26}" x2="${x}" y2="${y + 32}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>
        </g>`;
    });

    // Farolillos que suben al cielo
    const skyLanterns = [
      [46, 116, 0.85, "#ffb85c", 0.4, 6.0],
      [86, 66, 0.55, "#ffd98a", 1.2, 7.5],
      [124, 42, 0.42, "#ffc56e", 2.1, 5.6],
      [178, 108, 0.8, "#ff9d6c", 0.9, 6.6],
      [218, 54, 0.5, "#ffd98a", 1.8, 7.2],
      [264, 112, 0.9, "#ffb85c", 0.2, 5.8],
      [296, 56, 0.46, "#f78d8d", 1.5, 6.4]
    ];
    let sky = "";
    skyLanterns.forEach(function (l) {
      const [x, y, s, color, delay, duration] = l;
      sky += `
        <g class="art-float" style="animation-delay:-${delay}s; animation-duration:${duration}s">
          <circle cx="${x}" cy="${y}" r="${28 * s}" fill="url(#far-glow)" opacity=".62"/>
          <path d="M${x - 9 * s} ${y - 12 * s} Q ${x} ${y - 18 * s} ${x + 9 * s} ${y - 12 * s} L ${x + 7 * s} ${y + 11 * s} Q ${x} ${y + 15 * s} ${x - 7 * s} ${y + 11 * s} Z" fill="${color}"/>
          <ellipse cx="${x}" cy="${y + 12 * s}" rx="${5 * s}" ry="${1.7 * s}" fill="#fff2c0" opacity=".9"/>
        </g>`;
    });

    // Lluvia de luz
    let rain = "";
    for (let i = 0; i < 18; i++) {
      const x = (random() * 320).toFixed(1);
      const y = (random() * 128).toFixed(1);
      const len = (5 + random() * 4).toFixed(1);
      const delay = (-random() * 1.4).toFixed(2);
      rain += `<line x1="${x}" y1="${y}" x2="${(x - 2.4).toFixed(1)}" y2="${(Number(y) + Number(len)).toFixed(1)}" stroke="#ffe3a0" stroke-width="1.2" stroke-linecap="round" class="art-rain" style="animation-delay:${delay}s"/>`;
    }

    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.farolillos}">
  <defs>
    <linearGradient id="far-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d1a4b"/>
      <stop offset=".42" stop-color="#4b3478"/>
      <stop offset=".74" stop-color="#a2537f"/>
      <stop offset="1" stop-color="#f29a6b"/>
    </linearGradient>
    <radialGradient id="far-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffd684" stop-opacity=".9"/>
      <stop offset=".5" stop-color="#ffb05c" stop-opacity=".35"/>
      <stop offset="1" stop-color="#ffb05c" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="240" fill="url(#far-sky)"/>
  <circle cx="36" cy="34" r="30" fill="#ffe9b3" opacity=".14"/>
  <path d="M44 22 A14 14 0 1 0 44 46 A11 11 0 1 1 44 22 Z" fill="#ffe9b3"/>
  ${starField(18, 86, 7)}
  <g fill="#ffffff" opacity=".22">
    <ellipse cx="250" cy="70" rx="44" ry="8"/>
    <ellipse cx="70" cy="86" rx="36" ry="6"/>
  </g>
  ${sky}
  ${rain}
  <path d="M-10 76 Q 160 138 330 70" fill="none" stroke="#1a1436" stroke-width="1.6"/>
  ${stringLanterns}
  ${town}
  <rect y="236" width="320" height="4" fill="#171130"/>
</svg>`;
  }

  /* ------------------------------------------------------------------------
     5 · Miramar
     ------------------------------------------------------------------------ */

  function artEstrellas() {
    const waves = [];
    const waveRows = [
      { y: 172, x: 8 }, { y: 186, x: 46 }, { y: 196, x: 12 },
      { y: 208, x: 168 }, { y: 216, x: 30 }, { y: 228, x: 196 }
    ];
    waveRows.forEach(function (row, index) {
      waves.push(`<path d="M${row.x} ${row.y} q9 -4 18 0 t18 0 t18 0 t18 0" class="art-flicker" style="animation-delay:-${(index * 0.4).toFixed(2)}s"/>`);
    });

    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.estrellas}">
  <defs>
    <linearGradient id="est-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a1234"/>
      <stop offset=".45" stop-color="#1c2a63"/>
      <stop offset=".78" stop-color="#3f3d80"/>
      <stop offset="1" stop-color="#7a4f8e"/>
    </linearGradient>
    <linearGradient id="est-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#233f72"/>
      <stop offset="1" stop-color="#091731"/>
    </linearGradient>
    <radialGradient id="est-moon" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fdf8e3"/>
      <stop offset=".45" stop-color="#dfe6ff" stop-opacity=".5"/>
      <stop offset="1" stop-color="#b9c6ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="est-tail" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff8dc" stop-opacity=".95"/>
    </linearGradient>
  </defs>
  <rect width="320" height="240" fill="url(#est-sky)"/>
  <path d="M-10 120 C 70 96, 170 62, 330 8 L330 58 C 210 92, 100 130, -10 168 Z" fill="#9db4ff" opacity=".1"/>
  <path d="M-10 136 C 90 108, 190 76, 330 30 L330 50 C 200 90, 90 124, -10 152 Z" fill="#c9b8ff" opacity=".07"/>
  ${starField(54, 150, 11)}
  <circle cx="258" cy="50" r="66" fill="url(#est-moon)" class="art-pulse"/>
  <circle cx="258" cy="50" r="23" fill="#fbf6e0"/>
  <g fill="#b9b7c9" opacity=".22">
    <circle cx="250" cy="44" r="5"/>
    <circle cx="264" cy="56" r="3.5"/>
    <circle cx="253" cy="58" r="2.4"/>
  </g>
  <g fill="none" stroke="#cfe0ff" stroke-width=".8" opacity=".35">
    <path d="M36 58 L62 76 L50 98 L82 104 L96 78 Z"/>
  </g>
  <g fill="#e6eeff">
    <circle cx="36" cy="58" r="1.7" class="art-twinkle"/>
    <circle cx="62" cy="76" r="1.4" class="art-twinkle" style="animation-delay:-1s"/>
    <circle cx="50" cy="98" r="1.5" class="art-twinkle" style="animation-delay:-2s"/>
    <circle cx="82" cy="104" r="1.3" class="art-twinkle" style="animation-delay:-.5s"/>
    <circle cx="96" cy="78" r="1.6" class="art-twinkle" style="animation-delay:-1.6s"/>
  </g>
  <g class="art-shoot">
    <line x1="150" y1="58" x2="216" y2="29" stroke="url(#est-tail)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="${sparkle(150, 58, 6)}" fill="#fffdf2"/>
  </g>
  <g class="art-shoot art-shoot--2">
    <line x1="86" y1="40" x2="134" y2="19" stroke="url(#est-tail)" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="86" cy="40" r="2" fill="#fffdf2"/>
  </g>
  <rect y="152" width="320" height="88" fill="url(#est-sea)"/>
  <ellipse cx="258" cy="153" rx="86" ry="7" fill="#d7ddff" opacity=".22"/>
  <g fill="#e6ebff">
    <rect x="240" y="160" width="36" height="2" rx="1" opacity=".5" class="art-flicker"/>
    <rect x="247" y="168" width="22" height="2" rx="1" opacity=".45" class="art-flicker" style="animation-delay:-.6s"/>
    <rect x="236" y="177" width="44" height="2" rx="1" opacity=".4" class="art-flicker" style="animation-delay:-1.2s"/>
    <rect x="249" y="187" width="18" height="1.8" rx=".9" opacity=".4" class="art-flicker" style="animation-delay:-.3s"/>
    <rect x="238" y="197" width="40" height="1.8" rx=".9" opacity=".34" class="art-flicker" style="animation-delay:-1.5s"/>
    <rect x="251" y="208" width="15" height="1.6" rx=".8" opacity=".3" class="art-flicker" style="animation-delay:-.9s"/>
    <rect x="242" y="220" width="30" height="1.6" rx=".8" opacity=".26" class="art-flicker" style="animation-delay:-1.8s"/>
  </g>
  <g fill="none" stroke="#8fb0e8" stroke-width="1.4" stroke-linecap="round" opacity=".38">
    ${waves.join("")}
  </g>
  <g>
    <path d="M104 190 Q 126 198 150 190 L 144 181 H 110 Z" fill="#08112a"/>
    <line x1="128" y1="181" x2="128" y2="146" stroke="#08112a" stroke-width="2"/>
    <path d="M130 148 L130 178 L152 178 Z" fill="#0d1a38"/>
    <path d="M126 153 L126 178 L110 178 Z" fill="#101f42"/>
    <circle cx="128" cy="144" r="8" fill="#ffd98a" opacity=".25" class="art-pulse"/>
    <circle cx="128" cy="144" r="2.4" fill="#ffd98a" class="art-twinkle"/>
    <ellipse cx="127" cy="196" rx="22" ry="2.4" fill="#050d20" opacity=".5"/>
  </g>
  <path d="M0 240 V216 C 50 204, 110 210, 170 222 C 230 232, 280 228, 320 218 V240 Z" fill="#071021"/>
  <g stroke="#0c1930" stroke-width="2" stroke-linecap="round" fill="none">
    <path d="M22 222 q4 -14 10 -18"/>
    <path d="M31 224 q2 -11 7 -15"/>
    <path d="M292 224 q-3 -12 -8 -16"/>
    <path d="M283 226 q-1 -10 -6 -13"/>
  </g>
  <g transform="translate(58 226)">
    <path d="M-5 2 A5 5 0 1 1 5 2 Q 0 6 -5 2 Z" fill="#efe0c0"/>
    <path d="M-2 2 A2 2 0 1 1 2 2" fill="none" stroke="#b9a480" stroke-width="1"/>
  </g>
  <g transform="translate(270 224)">
    <path d="M-4 2 A4 4 0 1 1 4 2 Q 0 5 -4 2 Z" fill="#e3d2b0"/>
    <path d="M-1.6 2 A1.6 1.6 0 1 1 1.6 2" fill="none" stroke="#b09a74" stroke-width="1"/>
  </g>
  <path d="${sparkle(116, 30, 3)}" fill="#fff8dc" class="art-twinkle" style="animation-delay:-2.4s"/>
</svg>`;
  }

  /* ------------------------------------------------------------------------
     6 · Pluma y tintero (páginas escritas por ti)
     ------------------------------------------------------------------------ */

  function artTinta() {
    return `
<svg viewBox="0 0 320 240" role="img" aria-label="${RD.ART_LABELS.tinta}">
  <defs>
    <linearGradient id="tin-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#faf1dd"/>
      <stop offset=".6" stop-color="#f2e2c4"/>
      <stop offset="1" stop-color="#e8d2ab"/>
    </linearGradient>
    <linearGradient id="tin-ink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#33465f"/>
      <stop offset="1" stop-color="#162033"/>
    </linearGradient>
  </defs>
  <rect width="320" height="240" fill="url(#tin-bg)"/>
  <circle cx="168" cy="116" r="88" fill="none" stroke="#cdb58c" stroke-width="1.2" stroke-dasharray="2 6" opacity=".9"/>
  <circle cx="168" cy="116" r="68" fill="#fff8e8" opacity=".45"/>
  <ellipse cx="118" cy="214" rx="36" ry="6" fill="#24344c" opacity=".16"/>
  <g fill="#c19240" opacity=".5">
    <path d="${sparkle(64, 62, 5)}"/>
    <path d="${sparkle(262, 150, 4)}"/>
  </g>
  <!-- Tintero -->
  <g>
    <rect x="108" y="166" width="22" height="16" rx="2" fill="#33465f"/>
    <rect x="103" y="161" width="32" height="8" rx="4" fill="#1b2a40"/>
    <rect x="90" y="182" width="58" height="42" rx="11" fill="url(#tin-ink)"/>
    <path d="M97 190 q2 -3 6 -4" fill="none" stroke="#9fb6d4" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <g transform="rotate(-3 119 205)">
      <rect x="101" y="195" width="36" height="20" rx="3" fill="#f8eed6"/>
      <path d="${sparkle(119, 204, 4.4)}" fill="#c19240"/>
      <path d="M108 211 h22" stroke="#b9a480" stroke-width="1.4" stroke-linecap="round"/>
    </g>
  </g>
  <!-- Pluma -->
  <g class="art-float art-float--slow">
    <path d="M232 38 C 204 70, 164 108, 124 172" fill="none" stroke="#33465f" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M232 38 C 204 36, 162 54, 144 98 C 168 92, 190 78, 204 62 C 196 88, 168 114, 140 126 C 174 120, 210 90, 232 38 Z" fill="#fffaf0" stroke="#3d6f8a" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M206 72 C 214 86, 208 106, 190 122 C 194 102, 196 86, 206 72 Z" fill="#f1e3c8" stroke="#3d6f8a" stroke-width="1.2" stroke-linejoin="round"/>
    <g fill="none" stroke="#3d6f8a" stroke-width="1.1" stroke-linecap="round" opacity=".5">
      <path d="M222 48 L202 44"/>
      <path d="M212 62 L188 58"/>
      <path d="M200 80 L176 78"/>
      <path d="M190 98 L166 98"/>
      <path d="M168 116 L150 118"/>
    </g>
    <path d="M126 168 L120 184 L131 178 Z" fill="#22324a"/>
  </g>
  <!-- Tinta y destellos -->
  <g fill="#24344c">
    <circle cx="160" cy="200" r="2.6"/>
    <circle cx="171" cy="188" r="1.7"/>
    <circle cx="82" cy="212" r="2"/>
    <circle cx="92" cy="224" r="1.3"/>
  </g>
  <g fill="#2f6f68">
    <path d="${sparkle(246, 76, 5)}" class="art-twinkle"/>
    <path d="${sparkle(96, 96, 4)}" class="art-twinkle" style="animation-delay:-1.3s"/>
    <path d="${sparkle(196, 42, 3.4)}" class="art-twinkle" style="animation-delay:-2.1s"/>
  </g>
  <g fill="#c19240">
    <path d="${sparkle(268, 112, 3.6)}" class="art-twinkle art-twinkle--slow" style="animation-delay:-.6s"/>
    <path d="${sparkle(72, 140, 3)}" class="art-twinkle" style="animation-delay:-1.7s"/>
    <path d="${sparkle(228, 124, 2.6)}" class="art-twinkle" style="animation-delay:-.9s"/>
  </g>
  <g fill="none" stroke="#c19240" stroke-width="1.2" stroke-linecap="round" opacity=".55">
    <path d="M70 186 q10 -4 20 0"/>
    <path d="M74 194 q8 -3 16 0"/>
  </g>
</svg>`;
  }

  RD.art = {
    bosque: artBosque,
    viento: artViento,
    biblioteca: artBiblioteca,
    farolillos: artFarolillos,
    estrellas: artEstrellas,
    tinta: artTinta
  };

  RD.getArt = function (key) {
    const render = RD.art[key] || RD.art.tinta;
    return render();
  };
})();
