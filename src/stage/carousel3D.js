import { DISHES } from '../data/dishes.js';

const STEP_DEG = 360 / DISHES.length;

function renderPhotoDishMarkup(dish) {
  const steamMarkup = dish.hasSteam
    ? `<svg class="photo-steam-svg" viewBox="0 0 220 96" aria-hidden="true">
         <path class="steam-wisp s1" d="M72 86 Q60 58 76 34 Q88 18 72 4" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="4.5" stroke-linecap="round"/>
         <path class="steam-wisp s2" d="M110 90 Q126 60 108 32 Q96 16 112 2" fill="none" stroke="rgba(255,255,255,0.86)" stroke-width="5" stroke-linecap="round"/>
         <path class="steam-wisp s3" d="M148 86 Q136 58 152 34 Q164 18 148 6" fill="none" stroke="rgba(255,255,255,0.74)" stroke-width="4" stroke-linecap="round"/>
       </svg>`
    : '';

  const fssaiClass = dish.veg ? 'is-veg' : 'is-nonveg';
  const [gLeft, gRight] = dish.garnishes || ['./assets/garnishes/mint.png', './assets/garnishes/lemon.png'];

  return `
    <div class="floating-png-stage">
      <!-- Layer 1: Grounded Studio Contact Shadow + Pedestal Aura + Slide-Out Chef Specs -->
      <div class="layer-plate" aria-hidden="true">
        <div class="studio-contact-shadow"></div>
        <div class="studio-pedestal-ring"></div>
        <div class="gourmet-back-sheet">
          <span>🔥 ${dish.badgeLabel}</span>
          <span class="sheet-dot">•</span>
          <span>⏱ ${dish.prepTime}</span>
          <span class="sheet-dot">•</span>
          <span>${dish.calories}</span>
        </div>
      </div>

      <!-- Layer 2: Pure Ultra-High-Budget Floating Transparent PNG Platter (Zero Box/Border!) -->
      <div class="layer-food">
        <img
          class="dish-cutout-png"
          src="${dish.photoUrl}"
          alt="${dish.name}"
          width="860"
          height="640"
          loading="eager"
          decoding="async"
          draggable="false"
        />
      </div>

      <!-- Layer 3: Independent Floating Real Transparent PNG Garnish Cutouts (Higher Z-Depth!) -->
      <div class="layer-garnish" aria-hidden="true">
        <img class="dish-garnish g-left" src="${gLeft}" alt="" width="110" height="110" loading="eager" decoding="async" draggable="false" />
        <img class="dish-garnish g-right" src="${gRight}" alt="" width="106" height="106" loading="eager" decoding="async" draggable="false" />
      </div>

      <!-- Layer 4: Floating Swiggy/Zomato Glass HUD + Rising Steam -->
      <div class="layer-top" aria-hidden="true">
        ${steamMarkup}
        <div class="gourmet-hud-top">
          <div class="gourmet-ribbon-group">
            <span class="fssai-badge ${fssaiClass}" title="${dish.veg ? 'Pure Veg' : 'Non-Veg'}">
              <span class="fssai-symbol"></span>
            </span>
            <span class="gourmet-ribbon">★ ${dish.ribbon}</span>
          </div>
          <div class="zomato-rating-pill">
            <span class="rating-score">${dish.rating} ★</span>
            <span class="rating-count">(${dish.reviews})</span>
          </div>
        </div>

        <div class="gourmet-hud-bottom">
          <span class="gourmet-meta-chip">⏱ ${dish.prepTime} • ${dish.serves}</span>
        </div>
      </div>
    </div>
  `;
}

export class InteractiveVector3DStage {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.onDishChange = callbacks.onDishChange || (() => {});

    this.activeIndex = 0;
    this.currentAngle = 0;
    this.targetAngle = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.startX = 0;
    this.startY = 0;
    this.lastX = 0;
    this.dragTotalX = 0;
    this.tiltX = 0;
    this.tiltY = 0;
    this.targetTiltX = 0;
    this.targetTiltY = 0;
    this.exploded = false;
    this.rafId = null;
    this.isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    this.cards = [];
    this._mountDom();
    this._bindEvents();
    this._renderFrame();
    this._triggerLandAnimation(0);
  }

  _mountDom() {
    this.container.innerHTML = '';

    const aura = document.createElement('div');
    aura.className = 'hero-stage-aura';
    this.container.appendChild(aura);

    this.stageEl = document.createElement('div');
    this.stageEl.className = 'vector-3d-stage';
    this.container.appendChild(this.stageEl);

    DISHES.forEach((dish, idx) => {
      const card = document.createElement('div');
      card.className = 'vector-dish-card';
      card.dataset.index = String(idx);
      card.innerHTML = `
        <div class="dish-float-wrap">
          <div class="dish-tilt-wrap">
            ${renderPhotoDishMarkup(dish)}
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        if (this.dragMoved) return;
        if (idx !== this.activeIndex) {
          this.selectDish(idx);
        }
      });
      this.stageEl.appendChild(card);
      this.cards.push({
        index: idx,
        el: card,
        tiltWrap: card.querySelector('.dish-tilt-wrap'),
        landTimer: null,
      });
    });
  }

  _wake() {
    if (this.rafId === null) {
      this.rafId = requestAnimationFrame(() => this._loop());
    }
  }

  _bindEvents() {
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      this.startX = cx;
      this.startY = cy;
      this.lastX = cx;
      this.dragTotalX = 0;
      this._wake();
    };

    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;

      // Desktop-only subtle 3D tilt parallax (zero cost on mobile touchscreens)
      if (!e.touches && this.isFinePointer) {
        const nx = (cx / window.innerWidth - 0.5) * 2;
        const ny = (cy / window.innerHeight - 0.5) * 2;
        this.targetTiltY = nx * 10;
        this.targetTiltX = -ny * 7;
        this._wake();
      }

      if (!this.isDragging) return;
      const dx = cx - this.lastX;
      this.lastX = cx;
      this.dragTotalX = cx - this.startX;

      if (Math.abs(this.dragTotalX) > 6) {
        this.dragMoved = true;
      }

      // Direct 1:1 finger tracking with smooth sensitivity
      const sensitivity = window.innerWidth < 720 ? 0.3 : 0.22;
      this.targetAngle += -dx * sensitivity;
      this._syncActiveFromAngle(this.targetAngle);
      this._wake();
    };

    const onUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      if (!this.dragMoved) return;

      // Crisp native-app quick-flick snap: a quick >32px swipe advances cleanly by 1 dish
      const currentSnap = Math.round(this.targetAngle / STEP_DEG);
      let nextStep = currentSnap;
      const startStep = Math.round((this.targetAngle + this.dragTotalX * (window.innerWidth < 720 ? 0.3 : 0.22)) / STEP_DEG);
      if (nextStep === startStep && Math.abs(this.dragTotalX) > 32) {
        nextStep += this.dragTotalX < 0 ? 1 : -1;
      }

      this.targetAngle = nextStep * STEP_DEG;
      this._syncActiveFromAngle(this.targetAngle);
      this._wake();

      setTimeout(() => {
        this.dragMoved = false;
      }, 40);
    };

    this.container.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    this.container.addEventListener('touchstart', onDown, { passive: true });
    this.container.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp, { passive: true });
    window.addEventListener('resize', () => this._renderFrame(), { passive: true });

    let wheelLock = 0;
    this.container.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock < 180) return;
        wheelLock = now;
        this.stepDish(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
      },
      { passive: false }
    );
  }

  _triggerLandAnimation(idx) {
    const card = this.cards[idx];
    if (!card || this.exploded) return;
    card.el.classList.remove('just-landed');
    if (card.landTimer) clearTimeout(card.landTimer);
    void card.el.offsetWidth;
    card.el.classList.add('just-landed');
    card.landTimer = setTimeout(() => {
      card.el.classList.remove('just-landed');
    }, 900);
  }

  setExploded(enabled) {
    this.exploded = enabled;
    this.cards.forEach((c) => {
      if (enabled) {
        c.el.classList.remove('just-landed');
        if (c.landTimer) clearTimeout(c.landTimer);
      }
      c.el.classList.toggle('is-exploded', enabled && c.index === this.activeIndex);
    });
  }

  _syncActiveFromAngle(angleDeg) {
    const rawIdx = Math.round(angleDeg / STEP_DEG);
    const wrapped = ((rawIdx % DISHES.length) + DISHES.length) % DISHES.length;
    if (wrapped !== this.activeIndex) {
      this.activeIndex = wrapped;
      this.setExploded(this.exploded);
      this._triggerLandAnimation(wrapped);
      this.onDishChange(wrapped, DISHES[wrapped]);
    }
  }

  selectDish(index) {
    const targetIdx = ((index % DISHES.length) + DISHES.length) % DISHES.length;
    const currentStep = Math.round(this.targetAngle / STEP_DEG);
    const currentMod = ((currentStep % DISHES.length) + DISHES.length) % DISHES.length;
    let diff = targetIdx - currentMod;
    if (diff > DISHES.length / 2) diff -= DISHES.length;
    if (diff < -DISHES.length / 2) diff += DISHES.length;

    this.targetAngle = (currentStep + diff) * STEP_DEG;
    if (targetIdx !== this.activeIndex) {
      this.activeIndex = targetIdx;
      this.setExploded(this.exploded);
      this._triggerLandAnimation(targetIdx);
      this.onDishChange(targetIdx, DISHES[targetIdx]);
    }
    this._wake();
  }

  stepDish(delta) {
    this.selectDish(this.activeIndex + delta);
  }

  _renderFrame() {
    const vw = window.innerWidth;
    const isMobile = vw < 720;
    const spreadX = isMobile ? vw * 0.72 : Math.min(vw * 0.42, 460);

    this.cards.forEach((card) => {
      const relDeg = ((card.index * STEP_DEG - this.currentAngle) % 360 + 540) % 360 - 180;
      const absDeg = Math.abs(relDeg);

      if (absDeg > 110) {
        card.el.style.visibility = 'hidden';
        card.el.style.pointerEvents = 'none';
        return;
      }

      card.el.style.visibility = 'visible';
      const norm = relDeg / STEP_DEG;
      const absNorm = Math.abs(norm);

      // Pure GPU 3D Coverflow transforms ONLY (locked 60fps on every phone!)
      const x = Math.sin(norm * 0.6) * spreadX * 1.72;
      const y = absNorm * (isMobile ? 14 : 26);
      const scale = Math.max(0.54, 1.04 - absNorm * 0.36);
      const rotY = Math.max(-30, Math.min(30, -norm * (isMobile ? 18 : 24)));
      const opacity = Math.max(0, 1 - Math.max(0, absNorm - 0.55) * 0.85);

      card.el.style.opacity = opacity.toFixed(3);
      card.el.style.zIndex = String(Math.round(100 - absDeg));
      card.el.style.pointerEvents = absNorm < 1.3 ? 'auto' : 'none';
      card.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;

      const isHero = absNorm < 0.35;
      card.el.classList.toggle('is-hero', isHero);
      card.el.classList.toggle('is-side', !isHero);

      if (this.isFinePointer) {
        card.tiltWrap.style.transform = isHero
          ? `rotateX(${this.tiltX.toFixed(2)}deg) rotateY(${this.tiltY.toFixed(2)}deg)`
          : 'none';
      }
    });
  }

  _loop() {
    const angleDiff = this.targetAngle - this.currentAngle;
    const tiltXDiff = this.targetTiltX - this.tiltX;
    const tiltYDiff = this.targetTiltY - this.tiltY;

    this.currentAngle += angleDiff * 0.18;
    this.tiltX += tiltXDiff * 0.1;
    this.tiltY += tiltYDiff * 0.1;

    this._renderFrame();

    const settled =
      !this.isDragging &&
      Math.abs(angleDiff) < 0.04 &&
      Math.abs(tiltXDiff) < 0.04 &&
      Math.abs(tiltYDiff) < 0.04;

    if (settled) {
      this.currentAngle = this.targetAngle;
      this._renderFrame();
      this.rafId = null;
    } else {
      this.rafId = requestAnimationFrame(() => this._loop());
    }
  }
}
