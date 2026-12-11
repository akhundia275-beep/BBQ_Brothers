import './styles.css';
import gsap from 'gsap';
import { DISHES } from './data/dishes.js';
import { RESTAURANT_CONFIG } from './config.js';
import { InteractiveVector3DStage } from './stage/carousel3D.js';
import { initFloatingElements } from './stage/floatingElements.js';

const stageRegionEl = document.getElementById('stage-region');
const container = document.getElementById('canvas-container');
const backdropEl = document.getElementById('studio-backdrop');
const bgWatermarkEl = document.getElementById('bg-watermark');
const brandTextEl = document.getElementById('brand-text');
const categoryBadgeEl = document.getElementById('dish-category-badge');
const dishInfoBlockEl = document.querySelector('.dish-info-block');
const dishNameEl = document.getElementById('dish-name');
const dishHindiEl = document.getElementById('dish-hindi');
const vegDotEl = document.getElementById('veg-dot');
const plateCounterEl = document.getElementById('plate-counter');
const priceInlineEl = document.getElementById('dish-price-inline');
const dishTaglineEl = document.getElementById('dish-tagline');
const dotDialEl = document.getElementById('dot-dial');
const layersBtn = document.getElementById('layers-btn');
const addOrderBtn = document.getElementById('add-order-btn');
const qtyStepperEl = document.getElementById('qty-stepper');
const stepperDecBtn = document.getElementById('stepper-dec');
const stepperIncBtn = document.getElementById('stepper-inc');
const stepperQtyEl = document.getElementById('stepper-qty');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartBadgeEl = document.getElementById('cart-badge');

const drawerBackdrop = document.getElementById('drawer-backdrop');
const orderDrawer = document.getElementById('order-drawer');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const drawerListEl = document.getElementById('drawer-list');
const drawerSubtotalEl = document.getElementById('drawer-subtotal');
const drawerGstEl = document.getElementById('drawer-gst');
const drawerTotalEl = document.getElementById('drawer-total');
const placeOrderBtn = document.getElementById('place-order-btn');

// Customer Profile & WhatsApp Order elements
const custNameInput = document.getElementById('cust-name');
const custPhoneInput = document.getElementById('cust-phone');
const custTableInput = document.getElementById('cust-table');
const custNoteInput = document.getElementById('cust-note');
const profileErrorEl = document.getElementById('profile-error');
const orderSuccessBox = document.getElementById('order-success-box');
const successOrderIdEl = document.getElementById('success-order-id');
const reopenWaLink = document.getElementById('reopen-wa-link');
const copyOrderBtn = document.getElementById('copy-order-btn');

let currentDishIndex = 0;
let lastFormattedSummary = '';
const cart = new Map();

// Parse QR URL parameters (?table=01&dish=hyderabadi-biryani&wa=919876543210)
const params = new URLSearchParams(window.location.search);
const tableParam = params.get('table');
const dishParam = params.get('dish');
const waParam = (params.get('wa') || '').replace(/\D/g, '');
const targetWhatsappNumber = waParam.length >= 10 ? waParam : RESTAURANT_CONFIG.whatsappNumber;

// Load saved customer profile from localStorage
const PROFILE_STORAGE_KEY = 'zaika3d_customer_profile';
function loadSavedProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || '{}');
    if (saved.name) custNameInput.value = saved.name;
    if (saved.phone) custPhoneInput.value = saved.phone;
    if (saved.table) custTableInput.value = saved.table;
  } catch {
    // ignore storage errors
  }
  if (tableParam) {
    brandTextEl.textContent = `${RESTAURANT_CONFIG.brandName} • Table ${tableParam}`;
    custTableInput.value = `Table ${tableParam}`;
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

loadSavedProfile();

// Build clean 12-dot rotation dial
DISHES.forEach((dish, idx) => {
  const dot = document.createElement('button');
  dot.className = 'dial-dot';
  dot.title = `${dish.name} • ₹${dish.price}`;
  dot.setAttribute('aria-label', dish.name);
  dot.addEventListener('click', () => scene3D.selectDish(idx));
  dotDialEl.appendChild(dot);
});

let floatingFx = null;
if (stageRegionEl) {
  floatingFx = initFloatingElements(stageRegionEl);
}

const bgThemeState = {
  top: DISHES[0].bgTop,
  mid: DISHES[0].bgMid,
  glow: DISHES[0].bgGlow,
  accent: DISHES[0].accent,
};

function applyDynamicBackground() {
  const auraEl = document.querySelector('.hero-stage-aura');
  const ringEl = document.querySelector('.decorative-ring');
  backdropEl.style.background = `radial-gradient(circle at 50% 42%, ${bgThemeState.glow} 0%, transparent 56%), linear-gradient(165deg, ${bgThemeState.top} 0%, ${bgThemeState.mid} 100%)`;
  if (auraEl) {
    auraEl.style.background = `radial-gradient(circle, ${bgThemeState.glow} 0%, transparent 72%)`;
  }
  if (ringEl) {
    ringEl.style.borderColor = bgThemeState.accent;
    ringEl.style.opacity = '0.32';
  }
  document.documentElement.style.setProperty('--dish-accent', bgThemeState.accent);
}

let isFirstRender = true;
function renderDish(index, dish) {
  currentDishIndex = index;
  dishNameEl.textContent = dish.name;
  if (bgWatermarkEl) bgWatermarkEl.textContent = dish.name;
  if (categoryBadgeEl) categoryBadgeEl.textContent = dish.category;
  dishHindiEl.textContent = dish.hindi;
  vegDotEl.className = `fssai-badge ${dish.veg ? 'is-veg' : 'is-nonveg'}`;
  plateCounterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(DISHES.length).padStart(2, '0')}`;
  priceInlineEl.textContent = `${RESTAURANT_CONFIG.currency}${dish.price}`;
  dishTaglineEl.textContent = dish.tagline;
  syncActionCta();

  // Smooth GSAP real-time color interpolation across backdrop, center glow aura, rotating ring & accent!
  if (isFirstRender) {
    bgThemeState.top = dish.bgTop;
    bgThemeState.mid = dish.bgMid;
    bgThemeState.glow = dish.bgGlow;
    bgThemeState.accent = dish.accent;
    applyDynamicBackground();
  } else {
    gsap.to(bgThemeState, {
      top: dish.bgTop,
      mid: dish.bgMid,
      glow: dish.bgGlow,
      accent: dish.accent,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
      onUpdate: applyDynamicBackground,
    });
  }

  dotDialEl.querySelectorAll('.dial-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  // GSAP spring typography & floating spices choreography on every dish switch
  if (!isFirstRender) {
    if (dishInfoBlockEl) {
      gsap.fromTo(
        dishInfoBlockEl,
        { y: 16, opacity: 0.25, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)', overwrite: 'auto' }
      );
    }
    if (priceInlineEl) {
      gsap.fromTo(
        priceInlineEl,
        { scale: 0.78, rotation: -6 },
        { scale: 1, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' }
      );
    }
    if (floatingFx) floatingFx.burstOnDishChange();
  }
  isFirstRender = false;
}

const scene3D = new InteractiveVector3DStage(container, {
  onDishChange: (idx, dish) => renderDish(idx, dish),
});

if (dishParam) {
  const foundIdx = DISHES.findIndex((d) => d.id === dishParam);
  if (foundIdx !== -1) scene3D.selectDish(foundIdx);
}

renderDish(currentDishIndex, DISHES[currentDishIndex]);

prevBtn.addEventListener('click', () => scene3D.stepDish(-1));
nextBtn.addEventListener('click', () => scene3D.stepDish(1));

let layersExploded = false;
layersBtn.addEventListener('click', () => {
  layersExploded = !layersExploded;
  layersBtn.classList.toggle('active', layersExploded);
  layersBtn.textContent = layersExploded ? '✦ Close 3D' : '✦ 3D Layers';
  scene3D.setExploded(layersExploded);
});

window.addEventListener('keydown', (e) => {
  if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (e.key === 'ArrowRight') scene3D.stepDish(1);
  else if (e.key === 'ArrowLeft') scene3D.stepDish(-1);
});

function getBillSummary() {
  let count = 0;
  let subtotal = 0;
  const items = [];
  cart.forEach((qty, dishId) => {
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish) return;
    count += qty;
    const lineTotal = dish.price * qty;
    subtotal += lineTotal;
    items.push({ dish, qty, lineTotal });
  });
  const gst = Math.round((subtotal * RESTAURANT_CONFIG.gstPercent) / 100);
  const grandTotal = subtotal + gst;
  return { count, subtotal, gst, grandTotal, items };
}

function syncActionCta() {
  const dish = DISHES[currentDishIndex];
  const qty = cart.get(dish.id) || 0;
  if (qty > 0) {
    addOrderBtn.hidden = true;
    qtyStepperEl.hidden = false;
    stepperQtyEl.textContent = String(qty);
  } else {
    addOrderBtn.hidden = false;
    qtyStepperEl.hidden = true;
    addOrderBtn.textContent = `ADD + • ${RESTAURANT_CONFIG.currency}${dish.price}`;
  }
}

function renderCart() {
  const { count, subtotal, gst, grandTotal, items } = getBillSummary();
  drawerListEl.innerHTML = '';

  if (items.length === 0) {
    drawerListEl.innerHTML =
      '<p style="color:#8c6b54;text-align:center;margin:18px 0;font-size:13.5px;">Your tray is empty.<br/>Swipe to add your favorite Indian dishes!</p>';
  } else {
    items.forEach(({ dish, qty }) => {
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div class="cart-item-main">
          <img class="cart-thumb" src="${dish.photoUrl}" alt="${dish.name}" width="52" height="40" />
          <div>
            <div class="cart-item-title">
              <span class="fssai-badge small ${dish.veg ? 'is-veg' : 'is-nonveg'}"><span class="fssai-symbol"></span></span>
              <span>${dish.name}</span>
            </div>
            <div style="font-size:12px;color:#b85814;margin-top:2px;">${RESTAURANT_CONFIG.currency}${dish.price} × ${qty} = <strong>${RESTAURANT_CONFIG.currency}${dish.price * qty}</strong></div>
          </div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-act="dec" data-id="${dish.id}">−</button>
          <span style="min-width:18px;text-align:center;font-weight:700;">${qty}</span>
          <button class="qty-btn" data-act="inc" data-id="${dish.id}">+</button>
        </div>
      `;
      drawerListEl.appendChild(row);
    });
  }

  cartBadgeEl.textContent = String(count);
  drawerSubtotalEl.textContent = `${RESTAURANT_CONFIG.currency}${subtotal}`;
  drawerGstEl.textContent = `${RESTAURANT_CONFIG.currency}${gst}`;
  drawerTotalEl.textContent = `${RESTAURANT_CONFIG.currency}${grandTotal}`;
  syncActionCta();

  drawerListEl.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const cur = cart.get(id) || 0;
      if (btn.dataset.act === 'inc') cart.set(id, cur + 1);
      else if (cur <= 1) cart.delete(id);
      else cart.set(id, cur - 1);
      orderSuccessBox.hidden = true;
      renderCart();
    });
  });
}

addOrderBtn.addEventListener('click', () => {
  const dish = DISHES[currentDishIndex];
  cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
  orderSuccessBox.hidden = true;
  renderCart();
  gsap.fromTo(qtyStepperEl, { scale: 0.88 }, { scale: 1, duration: 0.28, ease: 'back.out(2.2)' });
});

stepperIncBtn.addEventListener('click', () => {
  const dish = DISHES[currentDishIndex];
  cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
  orderSuccessBox.hidden = true;
  renderCart();
  gsap.fromTo(stepperQtyEl, { scale: 1.35 }, { scale: 1, duration: 0.22, ease: 'power2.out' });
});

stepperDecBtn.addEventListener('click', () => {
  const dish = DISHES[currentDishIndex];
  const cur = cart.get(dish.id) || 0;
  if (cur <= 1) cart.delete(dish.id);
  else cart.set(dish.id, cur - 1);
  orderSuccessBox.hidden = true;
  renderCart();
});

function toggleDrawer(open) {
  drawerBackdrop.classList.toggle('open', open);
  orderDrawer.classList.toggle('open', open);
}

cartToggleBtn.addEventListener('click', () => toggleDrawer(true));
closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

function buildWhatsAppOrderText(orderId, profile, bill) {
  const now = new Date();
  const timeStr = now.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const itemLines = bill.items
    .map(
      ({ dish, qty, lineTotal }, idx) =>
        `${idx + 1}. ${dish.veg ? '🟢' : '🔴'} *${dish.name}* (${dish.hindi})\n   Qty: ${qty} × ₹${dish.price} = *₹${lineTotal}*`
    )
    .join('\n');

  const lines = [
    `*🍽️ NEW 3D MENU ORDER — ${RESTAURANT_CONFIG.brandName.toUpperCase()}*`,
    `📍 ${RESTAURANT_CONFIG.address} | 📞 ${RESTAURANT_CONFIG.phoneDisplay}`,
    `Order ID: *${orderId}*`,
    `Time: ${timeStr}`,
    `────────────────────`,
    `*👤 CUSTOMER PROFILE*`,
    `Name: *${profile.name}*`,
    `Phone: ${profile.phone}`,
    `Table / Address: *${profile.table}*`,
  ];

  if (profile.note) {
    lines.push(`Note: _${profile.note}_`);
  }

  lines.push(
    `────────────────────`,
    `*🍛 ORDER DETAILS (${bill.count} items)*`,
    itemLines,
    `────────────────────`,
    `Subtotal: ₹${bill.subtotal}`,
    `GST (${RESTAURANT_CONFIG.gstPercent}%): ₹${bill.gst}`,
    `*GRAND TOTAL: ₹${bill.grandTotal}*`,
    ``,
    `_Sent via ${RESTAURANT_CONFIG.brandName} Interactive QR Menu_`
  );

  return lines.join('\n');
}

placeOrderBtn.addEventListener('click', () => {
  profileErrorEl.textContent = '';
  const bill = getBillSummary();

  if (bill.items.length === 0) {
    profileErrorEl.textContent = 'Pehle kam se kam ek dish tray me add karein.';
    return;
  }

  const name = custNameInput.value.trim();
  const phone = custPhoneInput.value.trim();
  const table = custTableInput.value.trim();
  const note = custNoteInput.value.trim();

  if (!name) {
    profileErrorEl.textContent = 'Kripya apna naam darj karein.';
    custNameInput.focus();
    return;
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    profileErrorEl.textContent = 'Kripya sahi 10-digit mobile number darj karein.';
    custPhoneInput.focus();
    return;
  }
  if (!table) {
    profileErrorEl.textContent = 'Kripya Table Number ya Address darj karein.';
    custTableInput.focus();
    return;
  }

  const profile = { name, phone, table, note };
  saveProfile({ name, phone, table });

  const orderId = `#Z3D-${Math.floor(1000 + Math.random() * 9000)}`;
  const messageText = buildWhatsAppOrderText(orderId, profile, bill);
  lastFormattedSummary = messageText;

  const waUrl = `https://wa.me/${targetWhatsappNumber}?text=${encodeURIComponent(messageText)}`;

  successOrderIdEl.textContent = `Order ${orderId}`;
  reopenWaLink.href = waUrl;
  orderSuccessBox.hidden = false;
  orderSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Open WhatsApp (app on mobile, WhatsApp Web on desktop)
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

copyOrderBtn.addEventListener('click', async () => {
  if (!lastFormattedSummary) return;
  try {
    await navigator.clipboard.writeText(lastFormattedSummary);
    copyOrderBtn.textContent = 'Copied ✓';
    setTimeout(() => {
      copyOrderBtn.textContent = 'Copy Summary';
    }, 1500);
  } catch {
    copyOrderBtn.textContent = 'Copy Failed';
  }
});

renderCart();
