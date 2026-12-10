import fs from 'fs';
import path from 'path';
import os from 'os';
import QRCode from 'qrcode';
import sharp from 'sharp';

function getLocalLanIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

const customUrl = process.argv[2];
const lanIp = getLocalLanIp();
const targetUrl = customUrl || `http://${lanIp}:5173/?table=01&wa=918178952837`;

const outDir = path.resolve(process.cwd(), 'qr-exports');
fs.mkdirSync(outDir, { recursive: true });

// Embed optimized 256px circular BBQ Brothers logo directly into SVG & PNG QR codes
const logoPath = path.resolve(process.cwd(), 'public', 'assets', 'bbq-brothers-logo.png');
const logoBuf = await sharp(logoPath).resize(256, 256).png().toBuffer();
const logoDataUri = `data:image/png;base64,${logoBuf.toString('base64')}`;

const qr = QRCode.create(targetUrl, { errorCorrectionLevel: 'H' });
const modules = qr.modules;
const size = modules.size;

const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
const isCenter = (r, c) => Math.hypot(r - (size - 1) / 2, c - (size - 1) / 2) < size * 0.145;

function buildQrInnerSvg(ox, oy, cell) {
  const lines = [];
  const addFinder = (cx, cy) => {
    const x = ox + cx * cell;
    const y = oy + cy * cell;
    lines.push(`<rect x="${x}" y="${y}" width="${cell * 7}" height="${cell * 7}" rx="${(cell * 1.8).toFixed(1)}" fill="#e65c00" />`);
    lines.push(`<rect x="${x + cell}" y="${y + cell}" width="${cell * 5}" height="${cell * 5}" rx="${(cell * 1.2).toFixed(1)}" fill="#ffffff" />`);
    lines.push(`<rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" rx="${(cell * 0.85).toFixed(1)}" fill="#ff8a24" />`);
  };
  addFinder(0, 0);
  addFinder(size - 7, 0);
  addFinder(0, size - 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!modules.get(r, c) || isFinder(r, c) || isCenter(r, c)) continue;
      const p = cell * 0.1;
      lines.push(`<rect x="${(ox + c * cell + p).toFixed(1)}" y="${(oy + r * cell + p).toFixed(1)}" width="${(cell - p * 2).toFixed(1)}" height="${(cell - p * 2).toFixed(1)}" rx="${(cell * 0.36).toFixed(1)}" fill="#261205" />`);
    }
  }

  const cx = ox + (size * cell) / 2;
  const cy = oy + (size * cell) / 2;
  const badgeR = size * cell * 0.135;
  lines.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(badgeR + 9).toFixed(1)}" fill="#ffffff" />`);
  lines.push(`<image href="${logoDataUri}" x="${(cx - badgeR).toFixed(1)}" y="${(cy - badgeR).toFixed(1)}" width="${(badgeR * 2).toFixed(1)}" height="${(badgeR * 2).toFixed(1)}" />`);
  return lines.join('\n  ');
}

// 1. Standalone Branded Vector QR SVG
const quiet = 4;
const cell = 16;
const dim = (size + quiet * 2) * cell;
const standaloneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}">
  <rect width="${dim}" height="${dim}" rx="32" fill="#ffffff" />
  ${buildQrInnerSvg(quiet * cell, quiet * cell, cell)}
</svg>\n`;
fs.writeFileSync(path.join(outDir, 'bbq-brothers-qr.svg'), standaloneSvg, 'utf8');

// 2. Print-Ready Branded Table Card SVG (1200x1600)
const cardW = 1200;
const cardH = 1600;
const plaque = 720;
const px = (cardW - plaque) / 2;
const py = 382;
const qCell = (plaque - 124) / size;

const cardSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cardW} ${cardH}" width="${cardW}" height="${cardH}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff6e1a" />
      <stop offset="100%" stop-color="#ffa82e" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="52%" r="46%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${cardW}" height="${cardH}" fill="url(#bg)" />
  <rect width="${cardW}" height="${cardH}" fill="url(#glow)" />
  <rect x="44" y="44" width="${cardW - 88}" height="${cardH - 88}" rx="42" fill="none" stroke="#ffffff" stroke-opacity="0.6" stroke-width="4" />

  <image href="${logoDataUri}" x="528" y="74" width="144" height="144" />
  <text x="600" y="284" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="800" font-size="66" letter-spacing="2">BARBEQUE BROTHERS</text>
  <text x="600" y="334" text-anchor="middle" fill="#fff5e0" font-family="Arial, sans-serif" font-weight="700" font-size="26" letter-spacing="1">SECTOR 132, NOIDA  •  CALL: 8178952837</text>

  <rect x="${px}" y="${py}" width="${plaque}" height="${plaque}" rx="46" fill="#ffffff" />
  ${buildQrInnerSvg(px + 62, py + 62, qCell)}

  <text x="600" y="1222" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="800" font-size="46">SCAN FOR 3D INTERACTIVE MENU</text>
  <text x="600" y="1282" text-anchor="middle" fill="#fff5e0" font-family="Arial, sans-serif" font-size="25">Veg &amp; Non-Veg • Order Directly on WhatsApp</text>

  <rect x="330" y="1358" width="540" height="68" rx="34" fill="#ffffff" fill-opacity="0.22" />
  <text x="600" y="1401" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="700" font-size="24">TABLE 01  •  SECTOR 132 NOIDA</text>
</svg>\n`;
fs.writeFileSync(path.join(outDir, 'bbq-brothers-table-card.svg'), cardSvg, 'utf8');

// 3. High-Res Branded PNG Table Card & Standalone QR PNG (rendered via sharp!)
await sharp(Buffer.from(standaloneSvg)).resize(1024, 1024).png().toFile(path.join(outDir, 'bbq-brothers-qr.png'));
await sharp(Buffer.from(cardSvg)).resize(1200, 1600).png().toFile(path.join(outDir, 'bbq-brothers-table-card.png'));

console.log(`Generated BBQ Brothers branded QR assets for: ${targetUrl}`);
