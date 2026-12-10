// 7 Bespoke 3D-Style Realistic Vector Food Illustrations matching Barbeque Brothers' exact reference photos.
// Every dish is structured into 3 animatable flying layers: .layer-plate, .layer-food, .layer-top (+ animated .vector-steam).

export const SHARED_SVG_DEFS = `
  <defs>
    <!-- Pure GPU-friendly radial shadow gradient (replaces slow CPU feDropShadow filters for locked 60fps on mobile!) -->
    <radialGradient id="floorShadowGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6b2804" stop-opacity="0.34" />
      <stop offset="65%" stop-color="#6b2804" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#6b2804" stop-opacity="0" />
    </radialGradient>

    <!-- Studio Ceramic & Plate Gradients -->
    <radialGradient id="plateRim" cx="35%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="62%" stop-color="#f8f6f2" />
      <stop offset="90%" stop-color="#e3dcd2" />
      <stop offset="100%" stop-color="#c8bfb4" />
    </radialGradient>
    <radialGradient id="plateWell" cx="44%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="72%" stop-color="#f2ede6" />
      <stop offset="100%" stop-color="#dcd4c8" />
    </radialGradient>
    <radialGradient id="slatePlate" cx="36%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#e6edf5" />
      <stop offset="65%" stop-color="#cfd8e3" />
      <stop offset="100%" stop-color="#9aa7b8" />
    </radialGradient>
    <linearGradient id="steelRim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="45%" stop-color="#d7dee8" />
      <stop offset="78%" stop-color="#9ca7b8" />
      <stop offset="100%" stop-color="#edf2f7" />
    </linearGradient>

    <!-- Chilla, Dosa, Paratha, Pav & Roll Gradients -->
    <radialGradient id="chillaGrad" cx="36%" cy="30%" r="72%">
      <stop offset="0%" stop-color="#fff48f" />
      <stop offset="48%" stop-color="#f5d442" />
      <stop offset="86%" stop-color="#d9ab1e" />
      <stop offset="100%" stop-color="#b3820e" />
    </radialGradient>
    <radialGradient id="eggWhite" cx="35%" cy="28%" r="70%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="70%" stop-color="#f5f3ee" />
      <stop offset="100%" stop-color="#dad6cd" />
    </radialGradient>
    <radialGradient id="eggYolk" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#ffe047" />
      <stop offset="46%" stop-color="#ffa812" />
      <stop offset="86%" stop-color="#e36d06" />
      <stop offset="100%" stop-color="#bd4c02" />
    </radialGradient>
    <radialGradient id="dosaGrad" cx="32%" cy="28%" r="74%">
      <stop offset="0%" stop-color="#ffefc2" />
      <stop offset="42%" stop-color="#ebb052" />
      <stop offset="80%" stop-color="#c4721d" />
      <stop offset="100%" stop-color="#8a440b" />
    </radialGradient>
    <radialGradient id="bananaLeaf" cx="38%" cy="35%" r="68%">
      <stop offset="0%" stop-color="#65cc56" />
      <stop offset="55%" stop-color="#2e8f38" />
      <stop offset="100%" stop-color="#175420" />
    </radialGradient>
    <radialGradient id="idliGrad" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="68%" stop-color="#f7f4ec" />
      <stop offset="100%" stop-color="#ddd6c8" />
    </radialGradient>
    <radialGradient id="sambarGrad" cx="40%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#f7b633" />
      <stop offset="48%" stop-color="#d97b16" />
      <stop offset="88%" stop-color="#9e4708" />
      <stop offset="100%" stop-color="#6b2b03" />
    </radialGradient>
    <radialGradient id="parathaGrad" cx="38%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#fae09e" />
      <stop offset="50%" stop-color="#d9a54c" />
      <stop offset="88%" stop-color="#a86d22" />
      <stop offset="100%" stop-color="#78460f" />
    </radialGradient>
    <radialGradient id="bhajiGrad" cx="40%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#f57838" />
      <stop offset="50%" stop-color="#cf4919" />
      <stop offset="88%" stop-color="#91290a" />
      <stop offset="100%" stop-color="#5e1604" />
    </radialGradient>
    <linearGradient id="pavTop" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#f7b35c" />
      <stop offset="42%" stop-color="#cf7125" />
      <stop offset="100%" stop-color="#8f3f0c" />
    </linearGradient>
    <linearGradient id="pavCrumb" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fffaf0" />
      <stop offset="100%" stop-color="#e8dcc8" />
    </linearGradient>
    <linearGradient id="kathiWrap" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#fff8e8" />
      <stop offset="48%" stop-color="#f2dfb8" />
      <stop offset="86%" stop-color="#d4ad70" />
      <stop offset="100%" stop-color="#a87938" />
    </linearGradient>
    <radialGradient id="mintChutney" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#5cc452" />
      <stop offset="52%" stop-color="#276e2c" />
      <stop offset="100%" stop-color="#123d17" />
    </radialGradient>
    <radialGradient id="redChutney" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#ff6b35" />
      <stop offset="55%" stop-color="#c93514" />
      <stop offset="100%" stop-color="#7d1a07" />
    </radialGradient>
    <radialGradient id="cocoChutney" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="70%" stop-color="#edf2e6" />
      <stop offset="100%" stop-color="#cfd9c5" />
    </radialGradient>
    <radialGradient id="tamarindDip" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#b8532a" />
      <stop offset="60%" stop-color="#7a2c12" />
      <stop offset="100%" stop-color="#471506" />
    </radialGradient>
    <linearGradient id="steamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="40%" stop-color="#ffffff" stop-opacity="0.52" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
  </defs>
`;

const STEAM_SVG = `
  <g class="vector-steam" pointer-events="none">
    <path class="steam-wisp s1" d="M235 122 C222 98, 248 76, 232 48" fill="none" stroke="url(#steamGrad)" stroke-width="7" stroke-linecap="round" />
    <path class="steam-wisp s2" d="M280 110 C296 82, 266 58, 282 26" fill="none" stroke="url(#steamGrad)" stroke-width="8" stroke-linecap="round" />
    <path class="steam-wisp s3" d="M326 122 C314 96, 338 72, 322 44" fill="none" stroke="url(#steamGrad)" stroke-width="6.5" stroke-linecap="round" />
  </g>
`;

function plateBase(cx = 280, cy = 302, rx = 224, ry = 102, fill = 'url(#plateRim)') {
  return `
    <g class="layer-plate">
      <ellipse cx="${cx}" cy="${cy + 26}" rx="${rx * 1.06}" ry="${ry * 0.96}" fill="url(#floorShadowGrad)" />
      <ellipse cx="${cx}" cy="${cy + 11}" rx="${rx}" ry="${ry}" fill="#bfa992" opacity="0.55" />
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#ffffff" stroke-width="3.5" />
      <ellipse cx="${cx}" cy="${cy - 3}" rx="${rx * 0.78}" ry="${ry * 0.72}" fill="url(#plateWell)" />
      <path d="M${cx - rx * 0.85} ${cy - 8} A${rx * 0.88} ${ry * 0.88} 0 0 1 ${cx + rx * 0.65} ${cy - ry * 0.72}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.78" />
    </g>
  `;
}

function smallBowl(x, y, fillUrl, r = 46, bowlFill = 'url(#plateRim)') {
  return `
    <g transform="translate(${x} ${y})">
      <path d="M-${r} 0 C-${r} ${r * 0.86}, -${r * 0.58} ${r * 1.04}, 0 ${r * 1.04} C${r * 0.58} ${r * 1.04}, ${r} ${r * 0.86}, ${r} 0 Z" fill="${bowlFill}" />
      <ellipse cx="0" cy="0" rx="${r}" ry="${r * 0.48}" fill="${bowlFill}" stroke="#ffffff" stroke-width="2" />
      <ellipse cx="0" cy="2" rx="${r * 0.86}" ry="${r * 0.39}" fill="${fillUrl}" />
      <path d="M-${r * 0.52} -4 A${r * 0.58} ${r * 0.26} 0 0 1 ${r * 0.38} -9" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.58" />
    </g>
  `;
}

function mintLeaf(x, y, rot = 0, sc = 1) {
  return `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">
      <path d="M0 0 C-11 -9, -13 -24, 0 -34 C13 -24, 11 -9, 0 0 Z" fill="#32a83d" stroke="#186120" stroke-width="1.2" />
      <path d="M0 -3 L0 -30" stroke="#9cf59f" stroke-width="1.4" stroke-linecap="round" />
    </g>
  `;
}

function onionRing(x, y, sc = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${sc})">
      <ellipse cx="0" cy="0" rx="34" ry="18" fill="none" stroke="#9e1f5e" stroke-width="8" />
      <ellipse cx="0" cy="0" rx="28" ry="14" fill="none" stroke="#fff0f7" stroke-width="4.5" />
      <ellipse cx="0" cy="0" rx="18" ry="9" fill="none" stroke="#bd3378" stroke-width="3.5" />
    </g>
  `;
}

function lemonHalf(x, y, rot = 0, sc = 1) {
  return `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">
      <ellipse cx="0" cy="4" rx="28" ry="26" fill="#ffd226" />
      <ellipse cx="0" cy="0" rx="25" ry="23" fill="#fffbe8" />
      <ellipse cx="0" cy="0" rx="21" ry="19" fill="#ffe652" />
      <g stroke="#fffbe8" stroke-width="2">
        <line x1="-18" y1="0" x2="18" y2="0" />
        <line x1="0" y1="-16" x2="0" y2="16" />
        <line x1="-13" y1="-12" x2="13" y2="12" />
        <line x1="13" y1="-12" x2="-13" y2="12" />
      </g>
      <circle cx="0" cy="0" r="3.5" fill="#fffbe8" />
    </g>
  `;
}

export const VECTOR_DISHES = {
  // 1. MOONG DAL CHILLA — 3 stacked folded golden-yellow lentil crepes flecked with herbs + white bowl of green mint chutney
  'moong-dal-chilla': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      ${plateBase(280, 304, 224, 102, 'url(#slatePlate)')}

      <!-- 3 Stacked Half-Folded Golden Moong Dal Chillas -->
      <g class="layer-food">
        ${[
          { x: 266, y: 248, rot: -16 },
          { x: 292, y: 274, rot: -12 },
          { x: 318, y: 300, rot: -8 },
        ]
          .map(
            ({ x, y, rot }) => `
          <g transform="translate(${x} ${y}) rotate(${rot})">
            <!-- Plump folded semicircle crepe -->
            <path d="M-138 22 L138 -18 C144 46, 86 92, 0 92 C-86 92, -138 64, -138 22 Z" fill="url(#chillaGrad)" stroke="#c79716" stroke-width="2.2" />
            <!-- Soft folded top edge highlight -->
            <path d="M-128 19 L126 -16" stroke="#fff9c4" stroke-width="6" stroke-linecap="round" opacity="0.72" />
            <!-- Roasted golden spots & green coriander/chili flecks -->
            <ellipse cx="-48" cy="44" rx="18" ry="8" fill="#d48814" opacity="0.38" />
            <ellipse cx="42" cy="34" rx="22" ry="9" fill="#cc7d10" opacity="0.34" />
            <ellipse cx="8" cy="64" rx="16" ry="7" fill="#d48814" opacity="0.32" />
            <path d="M-22 36 L-12 32 M24 50 L36 46 M-68 54 L-58 50 M68 24 L78 20 M-4 22 L6 26" stroke="#2d9c38" stroke-width="4.5" stroke-linecap="round" />
            <circle cx="-34" cy="60" r="3" fill="#e65119" opacity="0.7" />
            <circle cx="52" cy="48" r="2.8" fill="#e65119" opacity="0.65" />
          </g>
        `
          )
          .join('')}
      </g>

      <!-- White Bowl of Fresh Dark Green Mint Chutney (Top Flying Layer) -->
      <g class="layer-top">
        ${smallBowl(166, 218, 'url(#mintChutney)', 58, 'url(#plateRim)')}
        <g transform="translate(166 218)">
          <circle cx="-18" cy="-4" r="3.5" fill="#7be86b" opacity="0.45" />
          <circle cx="14" cy="4" r="4" fill="#113815" opacity="0.45" />
          <circle cx="2" cy="-8" r="3" fill="#7be86b" opacity="0.4" />
          ${mintLeaf(4, 2, 18, 0.7)}
        </g>
      </g>
      ${STEAM_SVG}
    </svg>
  `,

  // 2. BOILED EGGS PLATTER — Clean white plate filled with halved boiled eggs & glossy jammy orange-gold yolks
  'boiled-eggs': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      ${plateBase(280, 296, 224, 110, 'url(#plateRim)')}

      <!-- Back & Middle Rows of Halved Boiled Eggs -->
      <g class="layer-food">
        ${[
          [184, 240, -14], [254, 224, 6], [326, 226, 12], [388, 250, 22],
          [148, 296, -24], [220, 286, -8], [296, 286, 8], [372, 296, 18],
        ]
          .map(
            ([x, y, r]) => `
          <g transform="translate(${x} ${y}) rotate(${r})">
            <ellipse cx="0" cy="4" rx="44" ry="30" fill="#cfc9be" />
            <ellipse cx="0" cy="0" rx="44" ry="29" fill="url(#eggWhite)" stroke="#ece8df" stroke-width="1.5" />
            <ellipse cx="6" cy="1" rx="22" ry="17" fill="url(#eggYolk)" />
            <ellipse cx="0" cy="-5" rx="9" ry="5" fill="#fff6a8" opacity="0.65" />
          </g>
        `
          )
          .join('')}
      </g>

      <!-- Front Hero Halved Eggs + Cracked Black Pepper & Salt Garnish (Top Flying Layer) -->
      <g class="layer-top">
        ${[
          [214, 344, -10], [308, 344, 12],
        ]
          .map(
            ([x, y, r]) => `
          <g transform="translate(${x} ${y}) rotate(${r})">
            <ellipse cx="0" cy="5" rx="48" ry="32" fill="#cfc9be" />
            <ellipse cx="0" cy="0" rx="48" ry="31" fill="url(#eggWhite)" stroke="#f2eee6" stroke-width="1.5" />
            <ellipse cx="6" cy="1" rx="24" ry="18" fill="url(#eggYolk)" />
            <ellipse cx="-1" cy="-5" rx="10" ry="5.5" fill="#fff8b8" opacity="0.72" />
            <!-- Cracked black pepper & chaat masala specks -->
            <circle cx="8" cy="2" r="1.8" fill="#2e241b" />
            <circle cx="14" cy="-3" r="1.5" fill="#2e241b" />
            <circle cx="2" cy="7" r="1.6" fill="#a83214" />
            <circle cx="-12" cy="4" r="1.5" fill="#2e241b" />
          </g>
        `
          )
          .join('')}
        ${mintLeaf(262, 316, -20, 0.8)}
        ${mintLeaf(274, 318, 28, 0.72)}
      </g>
    </svg>
  `,

  // 3. MASALA DOSA — Banana leaf + giant crispy golden-brown rolled dosa with yellow potato bhaji + 3 bowls (red, sambar, coconut)
  'masala-dosa': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Plate & Lush Banana Leaf -->
      <g class="layer-plate">
        <ellipse cx="280" cy="330" rx="242" ry="96" fill="url(#floorShadowGrad)" />
        <ellipse cx="280" cy="306" rx="228" ry="104" fill="url(#steelRim)" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="280" cy="298" rx="200" ry="88" fill="url(#bananaLeaf)" />
        <path d="M90 298 Q280 288 470 298" stroke="#9cf296" stroke-width="4" opacity="0.52" fill="none" />
        ${[-120, -70, -20, 30, 80, 130]
          .map(
            (dx) =>
              `<line x1="${280 + dx}" y1="296" x2="${300 + dx}" y2="236" stroke="#a6f59e" stroke-width="1.6" opacity="0.28" />
               <line x1="${280 + dx}" y1="298" x2="${300 + dx}" y2="358" stroke="#a6f59e" stroke-width="1.6" opacity="0.28" />`
          )
          .join('')}
      </g>

      <!-- Giant Crisp Rolled Golden Dosa Crepe -->
      <g class="layer-food">
        <!-- Spiced Yellow Potato Masala peeking from right wide opening (matching reference!) -->
        <ellipse cx="332" cy="292" rx="46" ry="38" fill="#f7be20" stroke="#c77e0a" stroke-width="2" />
        <circle cx="322" cy="284" r="5" fill="#216e27" />
        <circle cx="342" cy="296" r="4" fill="#d94214" />
        <circle cx="326" cy="304" r="3" fill="#2e1808" />

        <!-- Golden Crisp Rolled Cone sloping top-left to bottom-right -->
        <path d="M88 182 C76 196, 86 226, 108 242 L292 350 C328 362, 366 322, 358 272 C354 252, 342 238, 326 230 L132 162 C112 158, 96 168, 88 182 Z" fill="url(#dosaGrad)" stroke="#9e5310" stroke-width="2.5" />
        <!-- Crisp lacy golden-brown roast blisters & shine -->
        <path d="M120 182 L318 258" stroke="#fff7d6" stroke-width="8" stroke-linecap="round" opacity="0.52" />
        <path d="M112 208 L296 294" stroke="#994b0c" stroke-width="5" stroke-linecap="round" opacity="0.42" />
        <ellipse cx="188" cy="236" rx="22" ry="10" fill="#a85510" opacity="0.4" transform="rotate(24 188 236)" />
        <ellipse cx="254" cy="276" rx="24" ry="11" fill="#8f420a" opacity="0.38" transform="rotate(24 254 276)" />
        <ellipse cx="322" cy="294" rx="28" ry="48" fill="none" stroke="#e8a445" stroke-width="5" transform="rotate(14 322 294)" />
      </g>

      <!-- 3 Authentic Chutney & Sambar Bowls on Right (Top Flying Layer) -->
      <g class="layer-top">
        ${smallBowl(342, 174, 'url(#redChutney)', 48, 'url(#plateRim)')}
        ${mintLeaf(342, 174, -12, 0.72)}
        ${smallBowl(428, 230, 'url(#sambarGrad)', 50, 'url(#plateRim)')}
        ${mintLeaf(428, 228, 18, 0.75)}
        ${smallBowl(416, 320, 'url(#cocoChutney)', 46, '#3b424d')}
        ${mintLeaf(418, 318, -24, 0.68)}
      </g>
      ${STEAM_SVG}
    </svg>
  `,

  // 4. IDLI SAMBAR — 3 fluffy snow-white steamed rice idlis nestled in hot golden sambar bowl + coconut chutney side bowl
  'idli-sambar': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Deep White Ceramic Sambar Bowl -->
      <g class="layer-plate">
        <ellipse cx="280" cy="368" rx="190" ry="62" fill="url(#floorShadowGrad)" />
        <path d="M108 236 C116 346, 186 388, 280 388 C374 388, 444 346, 452 236 Z" fill="url(#plateRim)" />
        <ellipse cx="280" cy="236" rx="172" ry="96" fill="url(#plateRim)" stroke="#ffffff" stroke-width="4" />
        <ellipse cx="280" cy="240" rx="154" ry="82" fill="url(#sambarGrad)" />
        <!-- Tempered mustard seeds & vegetable carrot/pumpkin chunks in sambar -->
        <rect x="234" y="294" width="22" height="18" rx="6" fill="#ff9424" transform="rotate(14 245 303)" />
        <circle cx="176" cy="238" r="3" fill="#2e1808" />
        <circle cx="192" cy="224" r="2.6" fill="#2e1808" />
        <circle cx="378" cy="234" r="2.8" fill="#2e1808" />
        <circle cx="290" cy="306" r="2.8" fill="#2e1808" />
        <circle cx="212" cy="296" r="3.5" fill="#e64217" />
      </g>

      <!-- 3 Fluffy Pillowy Steamed White Idlis (Main Food Layer) -->
      <g class="layer-food">
        ${[
          [304, 200], [202, 246], [334, 272],
        ]
          .map(
            ([x, y]) => `
          <g transform="translate(${x} ${y})">
            <!-- Soft sambar dip glow around lower rim -->
            <ellipse cx="0" cy="14" rx="64" ry="42" fill="#e39219" opacity="0.55" />
            <!-- Fluffy white idli cushion -->
            <ellipse cx="0" cy="0" rx="62" ry="44" fill="url(#idliGrad)" stroke="#ffffff" stroke-width="2" />
            <ellipse cx="-16" cy="-14" rx="28" ry="14" fill="#ffffff" opacity="0.88" />
            <!-- Subtle steamed sponge micro-pores -->
            <circle cx="-14" cy="4" r="1.8" fill="#cfc7ba" opacity="0.7" />
            <circle cx="8" cy="-8" r="1.6" fill="#cfc7ba" opacity="0.7" />
            <circle cx="18" cy="6" r="1.8" fill="#cfc7ba" opacity="0.65" />
            <circle cx="-2" cy="12" r="1.5" fill="#cfc7ba" opacity="0.65" />
            <circle cx="-24" cy="-4" r="1.5" fill="#cfc7ba" opacity="0.6" />
          </g>
        `
          )
          .join('')}
      </g>

      <!-- Side Coconut Chutney Bowl & Curry Leaf Garnish (Top Flying Layer) -->
      <g class="layer-top">
        ${smallBowl(142, 160, 'url(#cocoChutney)', 48, 'url(#plateRim)')}
        <g transform="translate(142 160)">
          <circle cx="-12" cy="-2" r="2.6" fill="#2e1808" />
          <circle cx="10" cy="4" r="2.4" fill="#2e1808" />
          ${mintLeaf(2, 0, -22, 0.65)}
        </g>
        ${mintLeaf(278, 250, -16, 0.78)}
      </g>
      ${STEAM_SVG}
    </svg>
  `,

  // 5. ALOO PARATHA — 2 golden ghee-roasted parathas with toasted spots + chilled spiced dahi bowl + red onion rings + coriander
  'aloo-paratha': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      ${plateBase(280, 304, 226, 104, 'url(#plateRim)')}

      <!-- Two Stacked Golden Ghee-Brushed Aloo Parathas -->
      <g class="layer-food">
        <!-- Back Paratha -->
        <ellipse cx="242" cy="272" rx="132" ry="78" fill="url(#parathaGrad)" stroke="#9e6318" stroke-width="2.5" />
        <!-- Front Hero Paratha -->
        <g transform="translate(278 292)">
          <ellipse cx="0" cy="0" rx="138" ry="82" fill="url(#parathaGrad)" stroke="#a36518" stroke-width="2.5" />
          <!-- Glossy desi ghee sheen -->
          <ellipse cx="-38" cy="-24" rx="64" ry="26" fill="#fff5cc" opacity="0.42" transform="rotate(-10 -38 -24)" />
          <!-- Authentic Golden-Brown Tawa Roasted Spots -->
          ${[
            [-64, -18, 22, 11, -15], [14, -36, 20, 10, 12], [68, -10, 24, 12, -8],
            [-28, 26, 26, 12, 10], [44, 28, 22, 11, -16], [-84, 16, 16, 9, 18],
            [4, 2, 18, 9, -6], [88, 12, 15, 8, 22], [-18, -14, 14, 7, 8],
          ]
            .map(
              ([x, y, rx, ry, r]) =>
                `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7d3a0c" opacity="0.56" transform="rotate(${r} ${x} ${y})" />`
            )
            .join('')}
          <!-- Green herb flecks baked into dough -->
          <circle cx="-12" cy="-22" r="3.5" fill="#2c8f36" />
          <circle cx="48" cy="6" r="3.5" fill="#2c8f36" />
          <circle cx="-46" cy="14" r="3" fill="#2c8f36" />
        </g>
      </g>

      <!-- Spiced White Dahi Bowl, Crisp Red Onion Rings & Coriander Sprig (Top Flying Layer) -->
      <g class="layer-top">
        ${smallBowl(396, 198, '#fffdf7', 56, 'url(#plateRim)')}
        <g transform="translate(396 198)">
          <!-- Roasted jeera & red chili powder sprinkle on dahi -->
          <circle cx="-14" cy="-4" r="3" fill="#d93218" />
          <circle cx="12" cy="3" r="2.8" fill="#d93218" />
          <circle cx="-4" cy="6" r="2.5" fill="#b86b18" />
          <circle cx="18" cy="-5" r="2.4" fill="#b86b18" />
          <circle cx="-20" cy="4" r="2.2" fill="#b86b18" />
          <circle cx="4" cy="-8" r="2.5" fill="#d93218" />
          ${mintLeaf(0, 0, 12, 0.72)}
        </g>
        ${onionRing(148, 206, 1.02)}
        ${onionRing(180, 226, 0.88)}
        ${mintLeaf(382, 336, -34, 1.05)}
        ${mintLeaf(404, 344, 24, 0.96)}
        ${mintLeaf(366, 352, -70, 0.85)}
      </g>
      ${STEAM_SVG}
    </svg>
  `,

  // 6. BUTTER PAV BHAJI — White bowl of spiced bhaji with melting butter & mint + 2 toasted pav + lemon + onion/coriander/dip mini bowls
  'pav-bhaji': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Plate & Side Pav Plate -->
      <g class="layer-plate">
        <ellipse cx="264" cy="356" rx="220" ry="66" fill="url(#floorShadowGrad)" />
        <ellipse cx="364" cy="252" rx="134" ry="56" fill="url(#plateRim)" stroke="#ffffff" stroke-width="3" />
        <!-- Main White Bhaji Bowl -->
        <path d="M68 232 C76 322, 134 352, 212 352 C290 352, 348 322, 356 232 Z" fill="url(#plateRim)" />
        <ellipse cx="212" cy="232" rx="144" ry="64" fill="url(#plateRim)" stroke="#ffffff" stroke-width="3.5" />
      </g>

      <!-- Rich Spiced Bhaji & Two Pillowy Golden Butter-Toasted Pav Buns -->
      <g class="layer-food">
        <!-- Rich Spiced Vegetable Bhaji -->
        <ellipse cx="212" cy="234" rx="128" ry="54" fill="url(#bhajiGrad)" />
        <!-- Bhaji organic texture highlights -->
        <ellipse cx="164" cy="222" rx="28" ry="12" fill="#ff9e5e" opacity="0.35" />
        <ellipse cx="256" cy="244" rx="30" ry="12" fill="#822007" opacity="0.32" />
        <circle cx="152" cy="244" r="4" fill="#32a83d" />
        <circle cx="272" cy="224" r="4" fill="#32a83d" />

        <!-- Two Plump Golden Toasted Pav Buns (Back & Front) -->
        <g transform="translate(342 184) rotate(-6)">
          <rect x="-48" y="-8" width="96" height="44" rx="12" fill="url(#pavCrumb)" stroke="#d9c6ab" stroke-width="1.5" />
          <path d="M-50 -4 C-46 -40, 46 -40, 50 -4 Z" fill="url(#pavTop)" />
          <ellipse cx="-14" cy="-22" rx="20" ry="7" fill="#ffe1a8" opacity="0.52" />
        </g>
        <g transform="translate(416 206) rotate(8)">
          <rect x="-50" y="-8" width="100" height="46" rx="12" fill="url(#pavCrumb)" stroke="#d9c6ab" stroke-width="1.5" />
          <path d="M-52 -4 C-48 -42, 48 -42, 52 -4 Z" fill="url(#pavTop)" />
          <ellipse cx="-14" cy="-22" rx="22" ry="7" fill="#ffe1a8" opacity="0.54" />
        </g>
      </g>

      <!-- Melting Butter Pat, Mint Sprig, Lemon Half & 3 Mini Accompaniment Bowls (Top Flying Layer) -->
      <g class="layer-top">
        <!-- Melting Butter Pat on Bhaji -->
        <g transform="translate(220 236) rotate(-10)">
          <rect x="-26" y="-14" width="52" height="28" rx="7" fill="#ffea78" stroke="#edc034" stroke-width="2" />
          <rect x="-18" y="-9" width="28" height="9" rx="4" fill="#fffce0" opacity="0.85" />
        </g>
        ${mintLeaf(204, 214, -26, 0.9)}
        ${mintLeaf(222, 212, 34, 0.85)}

        <!-- Lemon Half & Green Chili beside Pav -->
        <path d="M352 252 Q384 268 414 252" fill="none" stroke="#228c2e" stroke-width="10" stroke-linecap="round" />
        ${lemonHalf(356, 246, -12, 0.9)}

        <!-- 3 Mini White Bowls: Chopped Onions, Chopped Coriander & Tamarind/Garlic Chutney -->
        ${smallBowl(348, 314, '#f7dce8', 42, 'url(#plateRim)')}
        <g transform="translate(348 314)">
          <rect x="-18" y="-6" width="10" height="7" rx="2" fill="#d994b6" />
          <rect x="4" y="-8" width="10" height="7" rx="2" fill="#fff2f8" />
          <rect x="-6" y="3" width="11" height="7" rx="2" fill="#c97aa3" />
          <rect x="10" y="2" width="9" height="6" rx="2" fill="#fff2f8" />
        </g>
        ${smallBowl(276, 362, 'url(#mintChutney)', 38, 'url(#plateRim)')}
        ${smallBowl(444, 308, 'url(#tamarindDip)', 40, 'url(#plateRim)')}
      </g>
      ${STEAM_SVG}
    </svg>
  `,

  // 7. BARBEQUE KATHI ROLL — 3 chunky charred flaky paratha wraps stuffed generously with smoky BBQ chunks, red peppers & fresh cilantro
  'kathi-roll': () => `
    <svg viewBox="0 0 560 440" class="dish-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Sleek Rectangular White Platter -->
      <g class="layer-plate">
        <ellipse cx="280" cy="382" rx="236" ry="54" fill="url(#floorShadowGrad)" />
        <rect x="56" y="244" width="448" height="148" rx="34" fill="#cfc7bc" />
        <rect x="56" y="232" width="448" height="148" rx="34" fill="url(#plateRim)" stroke="#ffffff" stroke-width="3.5" />
        <rect x="78" y="248" width="404" height="116" rx="22" fill="url(#plateWell)" />
      </g>

      <!-- 3 Plump Charred Kathi Rolls Angled Across the Platter -->
      <g class="layer-food">
        ${[
          { x: 162, y: 234, sc: 0.92 },
          { x: 266, y: 264, sc: 1.0 },
          { x: 374, y: 294, sc: 1.04 },
        ]
          .map(
            ({ x, y, sc }) => `
          <g transform="translate(${x} ${y}) scale(${sc})">
            <!-- Rolled Flaky Paratha Cylinder stretching back-right -->
            <path d="M-54 -44 L56 -88 C92 -82, 108 -34, 84 4 L-18 52 C-58 46, -78 -8, -54 -44 Z" fill="url(#kathiWrap)" stroke="#b38444" stroke-width="2.2" />
            <!-- Authentic Tawa Charred Paratha Blisters -->
            <ellipse cx="22" cy="-46" rx="24" ry="12" fill="#8f4614" opacity="0.62" transform="rotate(-22 22 -46)" />
            <ellipse cx="52" cy="-20" rx="20" ry="11" fill="#78350b" opacity="0.56" transform="rotate(-18 52 -20)" />
            <ellipse cx="4" cy="-20" rx="18" ry="9" fill="#9c4f18" opacity="0.52" transform="rotate(-20 4 -20)" />
            <path d="M-24 -50 L46 -78" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55" />

            <!-- Open Cut Front Cross-Section Revealing Rich Spiced Filling -->
            <ellipse cx="-32" cy="4" rx="36" ry="48" fill="#5e1f08" stroke="#e6c38c" stroke-width="6" transform="rotate(-14 -32 4)" />
            <!-- Spiced BBQ Tikka Chunks inside roll -->
            <ellipse cx="-42" cy="-12" rx="15" ry="12" fill="#eb5a1e" />
            <ellipse cx="-18" cy="-4" rx="14" ry="11" fill="#f58426" />
            <ellipse cx="-36" cy="18" rx="16" ry="12" fill="#d94414" />
            <ellipse cx="-16" cy="20" rx="12" ry="10" fill="#ff9d3b" />
            <!-- Red Bell Pepper Cubes, Onion Slivers & Chopped Green Cilantro -->
            <rect x="-46" y="2" width="11" height="9" rx="3" fill="#f02b24" transform="rotate(15 -40 6)" />
            <rect x="-26" y="-22" width="10" height="8" rx="3" fill="#f02b24" transform="rotate(-18 -21 -18)" />
            <path d="M-34 -24 Q-22 -14 -28 0 M-48 10 Q-34 18 -26 30" stroke="#ffdbf0" stroke-width="3.5" fill="none" stroke-linecap="round" />
            <circle cx="-30" cy="4" r="5" fill="#2db83d" />
            <circle cx="-44" cy="-24" r="4.5" fill="#2db83d" />
            <circle cx="-22" cy="14" r="4.5" fill="#2db83d" />
            <circle cx="-46" cy="26" r="4" fill="#3cd44c" />
          </g>
        `
          )
          .join('')}
      </g>

      <!-- Fresh Mint Chutney Dip Bowl & Scattered Cilantro Garnish (Top Flying Layer) -->
      <g class="layer-top">
        ${smallBowl(416, 178, 'url(#redChutney)', 44, 'url(#steelRim)')}
        ${mintLeaf(146, 336, -28, 0.9)}
        ${mintLeaf(262, 356, 22, 0.85)}
        ${mintLeaf(446, 246, 38, 0.8)}
      </g>
      ${STEAM_SVG}
    </svg>
  `,
};

export function getDishIllustrationSvg(dishId) {
  const fn = VECTOR_DISHES[dishId] || VECTOR_DISHES['moong-dal-chilla'];
  return fn();
}
