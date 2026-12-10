import { DISHES } from '../data/dishes.js';
import { SHARED_SVG_DEFS, getDishIllustrationSvg } from '../illustrations/index.js';

const STEP_DEG = 360 / DISHES.length; // ~51.4° per plate for 7 dishes

export class InteractiveVector3DStage {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.onDishChange = callbacks.onDishChange || (() => {});
    this.onAngleUpdate = callbacks.onAngleUpdate || (() => {});

    this.activeIndex = 0;
    this.currentAngle = 0;
    this.targetAngle = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.startX = 0;
    this.lastX = 0;
    this.velocity = 0;
    this.tiltX = 0;
    this.tiltY = 0;
    this.targetTiltX = 0;
    this.targetTiltY = 0;

    this.exploded = false;
    this.cards = [];
    this._mountDom();
    this._bindEvents();
    this._triggerLandAnimation(0);
    this._animate();
  }

  _mountDom() {
    this.container.innerHTML = '';

    // Inject ONE shared SVG defs bank so all 12 3D-style vector dishes share gradients & shadows with zero ID conflicts
    const defsHost = document.createElement('div');
    defsHost.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    defsHost.setAttribute('aria-hidden', 'true');
    defsHost.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0">${SHARED_SVG_DEFS}</svg>`;
    this.container.appendChild(defsHost);

    // Subtle glowing warm studio aura behind the hero plate
    const aura = document.createElement('div');
    aura.className = 'hero-stage-aura';
    this.container.appendChild(aura);

    // 3D Stage viewport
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
            ${getDishIllustrationSvg(dish.id)}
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
      });
    });
  }

  _bindEvents() {
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      this.startX = cx;
      this.lastX = cx;
      this.velocity = 0;
    };

    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;

      // Interactive 3D parallax tilt on pointer move
      if (!e.touches) {
        const nx = (cx / window.innerWidth - 0.5) * 2;
        const ny = (cy / window.innerHeight - 0.5) * 2;
        this.targetTiltY = nx * 12;
        this.targetTiltX = -ny * 9;
      }

      if (!this.isDragging) return;
      const dx = cx - this.lastX;
      this.lastX = cx;
      if (Math.abs(cx - this.startX) > 6) this.dragMoved = true;

      const deltaDeg = -dx * 0.24;
      this.targetAngle += deltaDeg;
      this.velocity = deltaDeg;
      this._syncActiveFromAngle(this.targetAngle);
    };

    const onUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      if (!this.dragMoved) return;

      const projected = this.targetAngle + this.velocity * 5;
      const snappedStep = Math.round(projected / STEP_DEG);
      this.targetAngle = snappedStep * STEP_DEG;
      this._syncActiveFromAngle(this.targetAngle);
      setTimeout(() => {
        this.dragMoved = false;
      }, 40);
    };

    this.container.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    this.container.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp, { passive: true });

    let wheelLock = 0;
    this.container.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock < 190) return;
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
    }, 980);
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
  }

  stepDish(delta) {
    this.selectDish(this.activeIndex + delta);
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    // Silky spring easing
    this.currentAngle += (this.targetAngle - this.currentAngle) * 0.12;
    this.tiltX += (this.targetTiltX - this.tiltX) * 0.08;
    this.tiltY += (this.targetTiltY - this.tiltY) * 0.08;

    const displayDeg = ((Math.round(this.currentAngle) % 360) + 360) % 360;
    this.onAngleUpdate(displayDeg);

    const vw = window.innerWidth;
    const isMobile = vw < 720;
    const spreadX = isMobile ? vw * 0.62 : Math.min(vw * 0.37, 460);

    this.cards.forEach((card) => {
      // Shortest signed angular offset (-180 .. +180) from active front position
      let relDeg = ((card.index * STEP_DEG - this.currentAngle) % 360 + 540) % 360 - 180;
      const absDeg = Math.abs(relDeg);

      if (absDeg > 112) {
        card.el.style.opacity = '0';
        card.el.style.pointerEvents = 'none';
        card.el.style.visibility = 'hidden';
        return;
      }

      card.el.style.visibility = 'visible';
      const norm = relDeg / STEP_DEG; // 0 = center hero, -1 = left neighbor, +1 = right neighbor
      const absNorm = Math.abs(norm);

      // Smooth curved 3D carousel arc: center hero pops big & sharp, neighbors arc softly blurred on left/right
      const x = Math.sin((norm * 0.54)) * spreadX * 1.95;
      const y = absNorm * (isMobile ? 28 : 42);
      const z = -absNorm * 220;
      const scale = Math.max(0.45, 1.06 - absNorm * 0.42);
      const rotY = -norm * 22;
      const blurPx = absNorm < 0.08 ? 0 : Math.min(7, (absNorm - 0.05) * 4.8);
      const opacity = Math.max(0, 1 - Math.max(0, absNorm - 0.72) * 0.75);

      card.el.style.opacity = opacity.toFixed(3);
      card.el.style.zIndex = String(Math.round(100 - absDeg));
      card.el.style.pointerEvents = absNorm < 1.35 ? 'auto' : 'none';
      card.el.style.filter = blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
      card.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;

      const isHero = absNorm < 0.35;
      card.el.classList.toggle('is-hero', isHero);
      card.tiltWrap.style.transform = isHero
        ? `rotateX(${this.tiltX.toFixed(2)}deg) rotateY(${this.tiltY.toFixed(2)}deg)`
        : 'rotateX(0deg) rotateY(0deg)';
    });
  }
}
