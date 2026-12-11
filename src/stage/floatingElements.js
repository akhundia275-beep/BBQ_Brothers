import gsap from 'gsap';

// Real photorealistic transparent PNG floating studio garnishes (depth-layered GSAP ambient parallax!)
const FLOATING_ITEMS = [
  {
    id: 'f-lemon-tl',
    cls: 'float-el pos-tl',
    src: './assets/garnishes/lemon.png',
    size: 74,
    depth: 1.25,
    ampY: 16,
    rot: 16,
    dur: 3.5,
  },
  {
    id: 'f-chili-ml',
    cls: 'float-el pos-ml',
    src: './assets/garnishes/chili.png',
    size: 86,
    depth: 1.45,
    ampY: 20,
    rot: -18,
    dur: 4.0,
  },
  {
    id: 'f-mint-bl',
    cls: 'float-el pos-bl',
    src: './assets/garnishes/mint.png',
    size: 72,
    depth: 0.95,
    ampY: 14,
    rot: 22,
    dur: 3.2,
  },
  {
    id: 'f-mint-tr',
    cls: 'float-el pos-tr',
    src: './assets/garnishes/mint.png',
    size: 78,
    depth: 1.3,
    ampY: 18,
    rot: -20,
    dur: 3.7,
  },
  {
    id: 'f-onion-mr',
    cls: 'float-el pos-mr',
    src: './assets/garnishes/onion.png',
    size: 84,
    depth: 1.38,
    ampY: 17,
    rot: 16,
    dur: 4.2,
  },
  {
    id: 'f-lemon-br',
    cls: 'float-el pos-br',
    src: './assets/garnishes/lemon.png',
    size: 66,
    depth: 1.05,
    ampY: 15,
    rot: -24,
    dur: 4.4,
  },
];

export function initFloatingElements(stageRegionEl) {
  const layer = document.createElement('div');
  layer.className = 'floating-elements-layer';
  layer.setAttribute('aria-hidden', 'true');

  // Subtle geometric decorative rotating compass ring behind the floating hero dish
  const ring = document.createElement('div');
  ring.className = 'decorative-ring';
  layer.appendChild(ring);

  // Rising warm golden BBQ ember particles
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
      onStart: () => gsap.set(spark, { opacity: 0.78 }),
    });
  }

  const nodes = [];
  FLOATING_ITEMS.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = item.cls;
    el.innerHTML = `<img class="float-png" src="${item.src}" alt="" width="${item.size}" height="${item.size}" loading="eager" decoding="async" draggable="false" />`;
    layer.appendChild(el);
    nodes.push({ el, item });

    gsap.fromTo(
      el,
      { y: -item.ampY * 0.5, rotation: -item.rot * 0.45 },
      {
        y: item.ampY * 0.5,
        rotation: item.rot * 0.55,
        duration: item.dur,
        delay: idx * 0.18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }
    );
  });

  stageRegionEl.prepend(layer);

  // Smooth desktop cursor parallax via GSAP quickTo (zero cost on mobile touchscreens)
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    const quickHandlers = nodes.map(({ el, item }) => ({
      qx: gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power3.out' }),
      qy: gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power3.out' }),
      depth: item.depth,
    }));
    window.addEventListener(
      'mousemove',
      (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 30;
        const ny = (e.clientY / window.innerHeight - 0.5) * 18;
        quickHandlers.forEach(({ qx, qy, depth }) => {
          qx(nx * depth);
          qy(ny * depth * 0.5);
        });
      },
      { passive: true }
    );
  }

  return {
    burstOnDishChange() {
      nodes.forEach(({ el, item }, i) => {
        gsap.fromTo(
          el,
          { scale: 0.74, rotation: (i % 2 === 0 ? -1 : 1) * 32 },
          {
            scale: 1,
            rotation: item.rot * 0.5,
            duration: 0.78,
            delay: i * 0.03,
            ease: 'back.out(2.1)',
            overwrite: 'auto',
          }
        );
      });
    },
  };
}
