import './qrStudio.css';
import QRCode from 'qrcode';
import { DISHES } from './data/dishes.js';

const THEMES = {
  sunset: {
    name: 'Mango Sunset',
    cardBgTop: '#ff6e1a',
    cardBgBottom: '#ffa82e',
    borderOuter: 'rgba(255, 255, 255, 0.65)',
    borderInner: 'rgba(255, 255, 255, 0.3)',
    titleColor: '#ffffff',
    accentColor: '#fff5e0',
    mutedColor: 'rgba(255, 255, 255, 0.92)',
    qrPlateBg: '#ffffff',
    qrDark: '#261205',
    qrFinderOuter: '#e65c00',
    qrFinderInner: '#ff8a24',
    badgeBg: 'rgba(255, 255, 255, 0.22)',
  },
  ivory: {
    name: 'Clean Cream',
    cardBgTop: '#fffaf2',
    cardBgBottom: '#ffeed6',
    borderOuter: '#ff8824',
    borderInner: 'rgba(255, 136, 36, 0.3)',
    titleColor: '#2b1405',
    accentColor: '#e05600',
    mutedColor: '#75533c',
    qrPlateBg: '#ffffff',
    qrDark: '#261205',
    qrFinderOuter: '#e65c00',
    qrFinderInner: '#ff942e',
    badgeBg: 'rgba(255, 123, 28, 0.12)',
  },
  obsidian: {
    name: 'Royal Dark',
    cardBgTop: '#16131c',
    cardBgBottom: '#0a090e',
    borderOuter: '#dca84a',
    borderInner: 'rgba(220, 168, 74, 0.35)',
    titleColor: '#fbf1d6',
    accentColor: '#e4b65c',
    mutedColor: '#b7ae9f',
    qrPlateBg: '#fffdf7',
    qrDark: '#16110a',
    qrFinderOuter: '#16110a',
    qrFinderInner: '#a86e18',
    badgeBg: 'rgba(220, 168, 74, 0.16)',
  },
  emerald: {
    name: 'Fresh Mint',
    cardBgTop: '#158a54',
    cardBgBottom: '#2bbd76',
    borderOuter: 'rgba(255, 255, 255, 0.6)',
    borderInner: 'rgba(255, 255, 255, 0.28)',
    titleColor: '#ffffff',
    accentColor: '#ebfff4',
    mutedColor: 'rgba(255, 255, 255, 0.9)',
    qrPlateBg: '#ffffff',
    qrDark: '#0b2b1a',
    qrFinderOuter: '#0f6e42',
    qrFinderInner: '#28a866',
    badgeBg: 'rgba(255, 255, 255, 0.2)',
  },
};

const urlInput = document.getElementById('url-input');
const brandInput = document.getElementById('brand-input');
const subtitleInput = document.getElementById('subtitle-input');
const tableInput = document.getElementById('table-input');
const waInput = document.getElementById('wa-input');
const dishSelect = document.getElementById('dish-select');
const canvas = document.getElementById('qr-card-canvas');
const ctx = canvas.getContext('2d');
const encodedUrlPreview = document.getElementById('encoded-url-preview');

const downloadPngBtn = document.getElementById('download-png-btn');
const downloadSvgBtn = document.getElementById('download-svg-btn');
const printBtn = document.getElementById('print-btn');

let currentThemeKey = 'sunset';
let currentModuleStyle = 'rounded';

// Preload BBQ Brothers circular logo for Canvas & SVG QR embedding
const brandLogoImg = new Image();
brandLogoImg.crossOrigin = 'anonymous';
let brandLogoDataUri = '';
brandLogoImg.onload = () => {
  try {
    const tmp = document.createElement('canvas');
    tmp.width = 256;
    tmp.height = 256;
    tmp.getContext('2d').drawImage(brandLogoImg, 0, 0, 256, 256);
    brandLogoDataUri = tmp.toDataURL('image/png');
  } catch {
    // fallback if tainted
  }
  renderCard();
};
brandLogoImg.src = './assets/bbq-brothers-logo.png';

DISHES.forEach((d, i) => {
  const opt = document.createElement('option');
  opt.value = d.id;
  opt.textContent = `${String(i + 1).padStart(2, '0')} • ${d.name} (${d.angle}°)`;
  dishSelect.appendChild(opt);
});

// Never default to `localhost` (phones cannot scan localhost!): swap to real LAN IP in local dev, or use live HTTPS origin when deployed
let defaultMenuUrl = new URL('./index.html', window.location.href).href.replace(/\/index\.html$/, '/');
if (
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
  typeof __LOCAL_LAN_IP__ !== 'undefined' &&
  __LOCAL_LAN_IP__ !== 'localhost'
) {
  defaultMenuUrl = defaultMenuUrl.replace(window.location.hostname, __LOCAL_LAN_IP__);
}
urlInput.value = defaultMenuUrl;

function getFinalUrl() {
  const raw = (urlInput.value || defaultMenuUrl).trim();
  try {
    const u = new URL(raw);
    const tableNumMatch = tableInput.value.trim().match(/\d+/);
    if (tableNumMatch) u.searchParams.set('table', tableNumMatch[0]);
    const waDigits = (waInput?.value || '').replace(/\D/g, '');
    if (waDigits.length >= 10) u.searchParams.set('wa', waDigits);
    if (dishSelect.value) u.searchParams.set('dish', dishSelect.value);
    return u.toString();
  } catch {
    return raw;
  }
}

function isFinderCell(r, c, size) {
  return (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
}

function isLogoCenter(r, c, size) {
  const center = (size - 1) / 2;
  return Math.hypot(r - center, c - center) < size * 0.145;
}

function drawRoundedRect(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

function drawFinderPattern(c, x, y, m, outer, inner, bg) {
  c.fillStyle = outer;
  drawRoundedRect(c, x, y, m * 7, m * 7, m * 1.8);
  c.fillStyle = bg;
  drawRoundedRect(c, x + m, y + m, m * 5, m * 5, m * 1.2);
  c.fillStyle = inner;
  drawRoundedRect(c, x + m * 2, y + m * 2, m * 3, m * 3, m * 0.85);
}

function renderCard() {
  const theme = THEMES[currentThemeKey];
  const finalUrl = getFinalUrl();
  encodedUrlPreview.textContent = finalUrl;

  const W = 1200;
  const H = 1600;
  canvas.width = W;
  canvas.height = H;

  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, theme.cardBgTop);
  bgGrad.addColorStop(1, theme.cardBgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Soft warm glow behind QR card
  const glow = ctx.createRadialGradient(W / 2, 810, 60, W / 2, 810, 560);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Clean modern rounded frame
  ctx.strokeStyle = theme.borderOuter;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(44, 44, W - 88, H - 88, 42);
  ctx.stroke();

  // Top Barbeque Brothers Circular Emblem + Bold Oswald Brand Title
  const brand = (brandInput.value || 'BARBEQUE BROTHERS').trim().toUpperCase();
  if (brandLogoImg.complete && brandLogoImg.naturalWidth > 0) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.drawImage(brandLogoImg, W / 2 - 72, 74, 144, 144);
    ctx.restore();
  }

  ctx.fillStyle = theme.titleColor;
  ctx.font = '700 68px "Oswald", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(brand, W / 2, 286);

  ctx.fillStyle = theme.mutedColor;
  ctx.font = '600 24px "Inter", sans-serif';
  ctx.fillText((subtitleInput.value || 'SECTOR 132, NOIDA  •  8178952837').trim(), W / 2, 334);

  // Clean white QR plaque
  const plaqueSize = 720;
  const plaqueX = (W - plaqueSize) / 2;
  const plaqueY = 382;

  ctx.save();
  ctx.shadowColor = 'rgba(130, 45, 0, 0.24)';
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = theme.qrPlateBg;
  ctx.beginPath();
  ctx.roundRect(plaqueX, plaqueY, plaqueSize, plaqueSize, 46);
  ctx.fill();
  ctx.restore();

  const qr = QRCode.create(finalUrl, { errorCorrectionLevel: 'H' });
  const modules = qr.modules;
  const size = modules.size;
  const quiet = 62;
  const qrArea = plaqueSize - quiet * 2;
  const mod = qrArea / size;
  const ox = plaqueX + quiet;
  const oy = plaqueY + quiet;

  drawFinderPattern(ctx, ox, oy, mod, theme.qrFinderOuter, theme.qrFinderInner, theme.qrPlateBg);
  drawFinderPattern(ctx, ox + (size - 7) * mod, oy, mod, theme.qrFinderOuter, theme.qrFinderInner, theme.qrPlateBg);
  drawFinderPattern(ctx, ox, oy + (size - 7) * mod, mod, theme.qrFinderOuter, theme.qrFinderInner, theme.qrPlateBg);

  ctx.fillStyle = theme.qrDark;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!modules.get(r, c) || isFinderCell(r, c, size) || isLogoCenter(r, c, size)) continue;
      const mx = ox + c * mod;
      const my = oy + r * mod;
      if (currentModuleStyle === 'rounded') {
        const p = mod * 0.1;
        drawRoundedRect(ctx, mx + p, my + p, mod - p * 2, mod - p * 2, mod * 0.36);
      } else if (currentModuleStyle === 'diamond') {
        const cx = mx + mod / 2;
        const cy = my + mod / 2;
        const rad = mod * 0.44;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad);
        ctx.lineTo(cx + rad, cy);
        ctx.lineTo(cx, cy + rad);
        ctx.lineTo(cx - rad, cy);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(mx, my, Math.ceil(mod), Math.ceil(mod));
      }
    }
  }

  // Center BBQ Brothers Logo Badge inside Level-H safe zone
  const cx = plaqueX + plaqueSize / 2;
  const cy = plaqueY + plaqueSize / 2;
  const badgeR = qrArea * 0.135;

  ctx.beginPath();
  ctx.arc(cx, cy, badgeR + 10, 0, Math.PI * 2);
  ctx.fillStyle = theme.qrPlateBg;
  ctx.fill();

  if (brandLogoImg.complete && brandLogoImg.naturalWidth > 0) {
    ctx.drawImage(brandLogoImg, cx - badgeR, cy - badgeR, badgeR * 2, badgeR * 2);
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = theme.qrFinderOuter;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(badgeR * 0.96)}px "Oswald", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BBQ', cx, cy + 2);
  }

  // Clean bottom call-to-action
  ctx.fillStyle = theme.titleColor;
  ctx.font = '600 50px "Oswald", sans-serif';
  ctx.fillText('SCAN TO EXPLORE 3D MENU', W / 2, 1226);

  ctx.fillStyle = theme.mutedColor;
  ctx.font = '500 25px "Inter", sans-serif';
  ctx.fillText('Swipe & rotate our signature Indian menu in 3D', W / 2, 1286);

  const tableLabel = (tableInput.value || 'TABLE 01').trim().toUpperCase();
  ctx.fillStyle = theme.badgeBg;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 190, 1365, 380, 68, 34);
  ctx.fill();

  ctx.fillStyle = theme.titleColor;
  ctx.font = '700 25px "Inter", sans-serif';
  ctx.fillText(tableLabel, W / 2, 1408);
}

function buildStandaloneSvg() {
  const theme = THEMES[currentThemeKey];
  const finalUrl = getFinalUrl();
  const qr = QRCode.create(finalUrl, { errorCorrectionLevel: 'H' });
  const modules = qr.modules;
  const size = modules.size;
  const quiet = 4;
  const cell = 16;
  const dim = (size + quiet * 2) * cell;
  const offset = quiet * cell;

  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}">`,
    `<rect width="${dim}" height="${dim}" rx="32" fill="${theme.qrPlateBg}" />`,
  ];

  const addFinder = (cx, cy) => {
    const x = offset + cx * cell;
    const y = offset + cy * cell;
    parts.push(`<rect x="${x}" y="${y}" width="${cell * 7}" height="${cell * 7}" rx="${cell * 1.8}" fill="${theme.qrFinderOuter}" />`);
    parts.push(`<rect x="${x + cell}" y="${y + cell}" width="${cell * 5}" height="${cell * 5}" rx="${cell * 1.2}" fill="${theme.qrPlateBg}" />`);
    parts.push(`<rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" rx="${cell * 0.85}" fill="${theme.qrFinderInner}" />`);
  };
  addFinder(0, 0);
  addFinder(size - 7, 0);
  addFinder(0, size - 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!modules.get(r, c) || isFinderCell(r, c, size) || isLogoCenter(r, c, size)) continue;
      const x = offset + c * cell;
      const y = offset + r * cell;
      if (currentModuleStyle === 'rounded') {
        const p = cell * 0.1;
        parts.push(`<rect x="${(x + p).toFixed(1)}" y="${(y + p).toFixed(1)}" width="${(cell - p * 2).toFixed(1)}" height="${(cell - p * 2).toFixed(1)}" rx="${(cell * 0.36).toFixed(1)}" fill="${theme.qrDark}" />`);
      } else if (currentModuleStyle === 'diamond') {
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        const rad = cell * 0.44;
        parts.push(`<polygon points="${cx},${cy - rad} ${cx + rad},${cy} ${cx},${cy + rad} ${cx - rad},${cy}" fill="${theme.qrDark}" />`);
      } else {
        parts.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${theme.qrDark}" />`);
      }
    }
  }

  const center = dim / 2;
  const badgeR = size * cell * 0.135;
  parts.push(`<circle cx="${center}" cy="${center}" r="${(badgeR + 9).toFixed(1)}" fill="${theme.qrPlateBg}" />`);
  if (brandLogoDataUri) {
    parts.push(`<image href="${brandLogoDataUri}" x="${(center - badgeR).toFixed(1)}" y="${(center - badgeR).toFixed(1)}" width="${(badgeR * 2).toFixed(1)}" height="${(badgeR * 2).toFixed(1)}" />`);
  } else {
    parts.push(`<circle cx="${center}" cy="${center}" r="${badgeR.toFixed(1)}" fill="${theme.qrFinderOuter}" />`);
    parts.push(`<text x="${center}" y="${center + badgeR * 0.34}" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="700" font-size="${Math.round(badgeR * 0.92)}">BBQ</text>`);
  }
  parts.push(`</svg>`);
  return parts.join('\n');
}

[urlInput, brandInput, subtitleInput, tableInput, waInput, dishSelect].forEach((el) => {
  if (!el) return;
  el.addEventListener('input', renderCard);
  el.addEventListener('change', renderCard);
});

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentThemeKey = btn.dataset.theme;
    renderCard();
  });
});

document.querySelectorAll('.style-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.style-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentModuleStyle = btn.dataset.style;
    renderCard();
  });
});

downloadPngBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = `bbq-brothers-3d-menu-card-${currentThemeKey}.png`;
  link.href = canvas.toDataURL('image/png', 1.0);
  link.click();
});

downloadSvgBtn.addEventListener('click', () => {
  const blob = new Blob([buildStandaloneSvg()], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `bbq-brothers-3d-menu-qr-${currentThemeKey}.svg`;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

printBtn.addEventListener('click', () => window.print());

if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderCard);
renderCard();
