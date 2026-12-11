import gsap from 'gsap';

// Pure-GPU, zero-filter 3D-shaded floating culinary elements (herbs, spices, lemon, chili, onion, garlic, embers)
const FLOATING_ITEMS = [
  {
    id: 'f-lemon',
    cls: 'float-el pos-tl',
    depth: 1.15,
    ampY: 16,
    rot: 14,
    dur: 3.4,
    svg: `<svg viewBox="0 0 90 90" width="76" height="76" xmlns="http://www.w3.org/2000/svg">
      <circle cx="45" cy="45" r="38" fill="#ffd226" />
      <circle cx="45" cy="45" r="33" fill="#fffbe8" />
      <circle cx="45" cy="45" r="28" fill="#ffe64d" />
      <g stroke="#fffbe8" stroke-width="3" stroke-linecap="round">
        <line x1="20" y1="45" x2="70" y2="45" /><line x1="45" y1="20" x2="45" y2="70" />
        <line x1="27" y1="27" x2="63" y2="63" /><line x1="63" y1="27" x2="27" y2="63" />
      </g>
      <circle cx="45" cy="45" r="5" fill="#fffbe8" />
      <ellipse cx="34" cy="30" rx="10" ry="5" fill="#ffffff" opacity="0.55" transform="rotate(-24 34 30)" />
    </svg>`,
  },
  {
    id: 'f-chili',
    cls: 'float-el pos-ml',
    depth: 1.35,
    ampY: 20,
    rot: -18,
    dur: 3.9,
    svg: `<svg viewBox="0 0 110 70" width="90" height="58" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 36 C34 12, 72 16, 98 48 C70 58, 32 58, 18 36 Z" fill="#e62b1e" />
      <path d="M24 34 C40 20, 68 22, 88 44" fill="none" stroke="#ff826b" stroke-width="5" stroke-linecap="round" opacity="0.65" />
      <path d="M22 36 C12 30, 8 20, 14 14" fill="none" stroke="#2d9e38" stroke-width="6" stroke-linecap="round" />
      <circle cx="20" cy="36" r="6" fill="#2d9e38" />
    </svg>`,
  },
  {
    id: 'f-mint-1',
    cls: 'float-el pos-bl',
    depth: 0.9,
    ampY: 14,
    rot: 22,
    dur: 3.1,
    svg: `<svg viewBox="0 0 70 84" width="60" height="72" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 76 C12 58, 10 26, 35 6 C60 26, 58 58, 35 76 Z" fill="#32b840" />
      <path d="M35 72 L35 12" stroke="#9cf7a2" stroke-width="3" stroke-linecap="round" />
      <path d="M35 46 L22 34 M35 34 L48 24 M35 56 L47 46" stroke="#9cf7a2" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      <ellipse cx="26" cy="34" rx="6" ry="12" fill="#a8ffae" opacity="0.35" transform="rotate(-14 26 34)" />
    </svg>`,
  },
  {
    id: 'f-mint-2',
    cls: 'float-el pos-tr',
    depth: 1.2,
    ampY: 18,
    rot: -20,
    dur: 3.6,
    svg: `<svg viewBox="0 0 70 84" width="64" height="76" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 76 C12 58, 10 26, 35 6 C60 26, 58 58, 35 76 Z" fill="#2aa638" />
      <path d="M35 72 L35 12" stroke="#9cf7a2" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="26" cy="34" rx="6" ry="12" fill="#a8ffae" opacity="0.35" transform="rotate(-14 26 34)" />
    </svg>`,
  },
  {
    id: 'f-onion',
    cls: 'float-el pos-mr',
    depth: 1.3,
    ampY: 17,
    rot: 16,
    dur: 4.1,
    svg: `<svg viewBox="0 0 92 64" width="78" height="54" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="46" cy="32" rx="36" ry="20" fill="none" stroke="#a62463" stroke-width="9" />
      <ellipse cx="46" cy="32" rx="29" ry="15" fill="none" stroke="#fff0f7" stroke-width="5" />
      <ellipse cx="46" cy="32" rx="18" ry="9" fill="none" stroke="#c9387e" stroke-width="4" />
    </svg>`,
  },
  {
    id: 'f-anise',
    cls: 'float-el pos-br',
    depth: 1.0,
    ampY: 15,
    rot: 26,
    dur: 4.4,
    svg: `<svg viewBox="0 0 80 80" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(40 40)">
        ${[0, 51, 102, 154, 205, 257, 308]
          .map(
            (a) =>
              `<ellipse cx="0" cy="-19" rx="7.5" ry="18" fill="#6e2a0f" stroke="#a64b24" stroke-width="1.4" transform="rotate(${a})" />`
          )
          .join('')}
        <circle cx="0" cy="0" r="8" fill="#b85928" />
        <circle cx="-2" cy="-2" r="3" fill="#ffcf9e" opacity="0.6" />
      </g>
    </svg>`,
  },
  {
    id: 'f-tomato',
    cls: 'float-el pos-top-mid-r',
    depth: 0.85,
    ampY: 13,
    rot: -15,
    dur: 3.3,
    svg: `<svg viewBox="0 0 76 76" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="38" r="32" fill="#e63222" />
      <circle cx="38" cy="38" r="25" fill="#ff5947" />
      <circle cx="38" cy="38" r="14" fill="#e63222" />
      <g fill="#ffe47a">
        <ellipse cx="26" cy="30" rx="3" ry="5" transform="rotate(-30 26 30)" />
        <ellipse cx="50" cy="30" rx="3" ry="5" transform="rotate(30 50 30)" />
        <ellipse cx="26" cy="48" rx="3" ry="5" transform="rotate(30 26 48)" />
        <ellipse cx="50" cy="48" rx="3" ry="5" transform="rotate(-30 50 48)" />
      </g>
      <ellipse cx="28" cy="24" rx="8" ry="4" fill="#ffffff" opacity="0.45" transform="rotate(-25 28 24)" />
    </svg>`,
  },
  {
    id: 'f-garlic',
    cls: 'float-el pos-top-mid-l',
    depth: 0.85,
    ampY: 14,
    rot: 18,
    dur: 3.7,
    svg: `<svg viewBox="0 0 64 72" width="48" height="54" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8 C46 18, 56 38, 46 56 C38 66, 20 66, 14 54 C6 38, 18 18, 32 8 Z" fill="#fff3d6" stroke="#dec08e" stroke-width="2" />
      <path d="M26 24 C20 34, 22 46, 28 54" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8" />
    </svg>`,
  },
];

export function initFloatingElements(stageRegionEl) {
  const layer = document.createElement('div');
  layer.className = 'floating-elements-layer';
  layer.setAttribute('aria-hidden', 'true');

  // Subtle geometric decorative rotating compass ring behind the hero dish
  const ring = document.createElement('div');
  ring.className = 'decorative-ring';
  layer.appendChild(ring);

  // Add rising warm golden BBQ ember dots
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement('span');
    spark.className = 'bbq-ember';
    spark.style.left = `${14 + ((i * 73) % 72)}%`;
    spark.style.top = `${56 + ((i * 29) % 34)}%`;
    const sz = 5 + (i % 4) * 2;
    spark.style.width = `${sz}px`;
    spark.style.height = `${sz}px`;
    layer.appendChild(spark);

    gsap.to(spark, {
      y: -(90 + (i % 4) * 35),
      x: (i % 2 === 0 ? 1 : -1) * (16 + (i % 3) * 10),
      opacity: 0,
      scale: 0.3,
      duration: 2.6 + (i % 4) * 0.7,
      delay: i * 0.32,
      repeat: -1,
      ease: 'power1.out',
      onStart: () => gsap.set(spark, { opacity: 0.75 }),
    });
  }

  const nodes = [];
  FLOATING_ITEMS.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = item.cls;
    el.innerHTML = item.svg;
    layer.appendChild(el);
    nodes.push({ el, item });

    // Organic GSAP floating bob & gentle rotation
    gsap.fromTo(
      el,
      { y: -item.ampY * 0.5, rotation: -item.rot * 0.4 },
      {
        y: item.ampY * 0.5,
        rotation: item.rot * 0.6,
        duration: item.dur,
        delay: idx * 0.18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }
    );
  });

  stageRegionEl.prepend(layer);

  // Smooth desktop cursor parallax via GSAP quickTo (skipped on touchscreens)
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    const quickHandlers = nodes.map(({ el, item }) => ({
      qx: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }),
      depth: item.depth,
    }));
    window.addEventListener(
      'mousemove',
      (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 28;
        quickHandlers.forEach(({ qx, depth }) => qx(nx * depth));
      },
      { passive: true }
    );
  }

  // Energetic spring swirl whenever the user rotates to a new dish
  return {
    burstOnDishChange() {
      nodes.forEach(({ el, item }, i) => {
        gsap.fromTo(
          el,
          { scale: 0.76, rotation: (i % 2 === 0 ? -1 : 1) * 28 },
          {
            scale: 1,
            rotation: item.rot * 0.5,
            duration: 0.75,
            delay: i * 0.025,
            ease: 'back.out(2.2)',
            overwrite: 'auto',
          }
        );
      });
    },
  };
}
