import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CRC32 calculation
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xedb88320 ^ (c >>> 1);
    else c = c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = data.length;
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(len, 0);

  const crcData = Buffer.concat([typeBuf, data]);
  const crcVal = crc32(crcData);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crcVal, 0);

  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function createPNG(width, height, pixelBuffer) {
  const header = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // 8 bit
  ihdrData[9] = 6; // RGBA
  ihdrData[10] = 0; // deflate
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // no interlace

  const ihdrChunk = createChunk('IHDR', ihdrData);

  const rowStride = width * 4;
  const rawData = Buffer.alloc(height * (rowStride + 1));
  for (let y = 0; y < height; y++) {
    rawData[y * (rowStride + 1)] = 0; // Filter None
    pixelBuffer.copy(
      rawData,
      y * (rowStride + 1) + 1,
      y * rowStride,
      (y + 1) * rowStride
    );
  }

  const compressed = zlib.deflateSync(rawData, { level: 9 });
  const idatChunk = createChunk('IDAT', compressed);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([header, ihdrChunk, idatChunk, iendChunk]);
}

function renderKisanSetuIcon(size, isMaskable = false) {
  const buf = Buffer.alloc(size * size * 4);

  const radius = isMaskable ? 0 : size * 0.22;
  const cx = size / 2;
  const cy = size / 2;
  const scale = isMaskable ? 0.72 : 0.88;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      let inBounds = true;
      let alpha = 255;

      if (!isMaskable) {
        const dx = Math.max(0, Math.abs(x - cx) - (cx - radius));
        const dy = Math.max(0, Math.abs(y - cy) - (cy - radius));
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > radius) {
          if (dist < radius + 1) {
            alpha = Math.floor((1 - (dist - radius)) * 255);
          } else {
            alpha = 0;
            inBounds = false;
          }
        }
      }

      if (!inBounds || alpha === 0) {
        buf[idx] = 0;
        buf[idx + 1] = 0;
        buf[idx + 2] = 0;
        buf[idx + 3] = 0;
        continue;
      }

      const gradRatio = (x + y * 1.2) / (size * 2.2);
      let bgR = Math.round(20 + 15 * (1 - gradRatio));
      let bgG = Math.round(75 + 35 * Math.sin(gradRatio * Math.PI));
      let bgB = Math.round(35 + 20 * (1 - gradRatio));

      if (!isMaskable) {
        const borderDistX = Math.min(x, size - 1 - x);
        const borderDistY = Math.min(y, size - 1 - y);
        if (borderDistX < 3 || borderDistY < 3) {
          bgR = Math.min(255, bgR + 25);
          bgG = Math.min(255, bgG + 45);
          bgB = Math.min(255, bgB + 25);
        }
      }

      const nx = (x - cx) / (cx * scale);
      const ny = (y - cy) / (cy * scale);

      let r = bgR;
      let g = bgG;
      let b = bgB;

      // Bridge / Arch arc
      const bridgeY = ny - 0.52;
      const bridgeDist = Math.sqrt(nx * nx * 1.8 + bridgeY * bridgeY);
      if (bridgeDist >= 0.42 && bridgeDist <= 0.62 && ny >= 0.15 && ny <= 0.72) {
        const blend = Math.min(1, Math.max(0, 1 - Math.abs(bridgeDist - 0.52) / 0.1));
        r = Math.round(r * (1 - blend) + 247 * blend);
        g = Math.round(g * (1 - blend) + 182 * blend);
        b = Math.round(b * (1 - blend) + 36 * blend);
      }

      // Central Stalk
      if (ny >= -0.65 && ny <= 0.48 && Math.abs(nx) <= 0.045) {
        const blend = 1 - Math.abs(nx) / 0.045;
        r = Math.round(r * (1 - blend) + 250 * blend);
        g = Math.round(g * (1 - blend) + 205 * blend);
        b = Math.round(b * (1 - blend) + 80 * blend);
      }

      // Wheat grain pods
      const grainLevels = [-0.48, -0.32, -0.16, 0.0, 0.16];
      for (let i = 0; i < grainLevels.length; i++) {
        const gy = grainLevels[i];
        const grainSizeY = 0.12;
        const grainSizeX = 0.16;

        // Left grain
        const ldx = (nx + 0.11) / grainSizeX;
        const ldy = (ny - gy + 0.04) / grainSizeY;
        const lDist = Math.sqrt(ldx * ldx + ldy * ldy);
        if (lDist <= 1.0) {
          const blend = Math.min(1, (1.0 - lDist) * 3);
          const isHighlight = ldx < -0.2;
          const grR = isHighlight ? 255 : 247;
          const grG = isHighlight ? 220 : 182;
          const grB = isHighlight ? 120 : 36;
          r = Math.round(r * (1 - blend) + grR * blend);
          g = Math.round(g * (1 - blend) + grG * blend);
          b = Math.round(b * (1 - blend) + grB * blend);
        }

        // Right grain
        const rdx = (nx - 0.11) / grainSizeX;
        const rdy = (ny - gy + 0.04) / grainSizeY;
        const rDist = Math.sqrt(rdx * rdx + rdy * rdy);
        if (rDist <= 1.0) {
          const blend = Math.min(1, (1.0 - rDist) * 3);
          const isHighlight = rdx > 0.2;
          const grR = isHighlight ? 255 : 247;
          const grG = isHighlight ? 220 : 182;
          const grB = isHighlight ? 120 : 36;
          r = Math.round(r * (1 - blend) + grR * blend);
          g = Math.round(g * (1 - blend) + grG * blend);
          b = Math.round(b * (1 - blend) + grB * blend);
        }
      }

      // Top wheat crown grain
      const topDx = nx / 0.09;
      const topDy = (ny + 0.58) / 0.14;
      const topDist = Math.sqrt(topDx * topDx + topDy * topDy);
      if (topDist <= 1.0) {
        const blend = Math.min(1, (1.0 - topDist) * 3);
        r = Math.round(r * (1 - blend) + 255 * blend);
        g = Math.round(g * (1 - blend) + 225 * blend);
        b = Math.round(b * (1 - blend) + 110 * blend);
      }

      // Side leaves
      const llx = (nx + 0.38) / 0.26;
      const lly = (ny - 0.28) / 0.12;
      const llDist = Math.sqrt(llx * llx + lly * lly);
      if (llDist <= 1.0 && nx < -0.08) {
        const blend = Math.min(1, (1.0 - llDist) * 3);
        r = Math.round(r * (1 - blend) + 147 * blend);
        g = Math.round(g * (1 - blend) + 213 * blend);
        b = Math.round(b * (1 - blend) + 162 * blend);
      }

      const rlx = (nx - 0.38) / 0.26;
      const rly = (ny - 0.28) / 0.12;
      const rlDist = Math.sqrt(rlx * rlx + rly * rly);
      if (rlDist <= 1.0 && nx > 0.08) {
        const blend = Math.min(1, (1.0 - rlDist) * 3);
        r = Math.round(r * (1 - blend) + 147 * blend);
        g = Math.round(g * (1 - blend) + 213 * blend);
        b = Math.round(b * (1 - blend) + 162 * blend);
      }

      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = alpha;
    }
  }

  return createPNG(size, size, buf);
}

// Generate SVG Icon
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#143f20" />
      <stop offset="50%" stop-color="#1f6533" />
      <stop offset="100%" stop-color="#0e2b16" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffdf70" />
      <stop offset="60%" stop-color="#f7b624" />
      <stop offset="100%" stop-color="#d46e04" />
    </linearGradient>
    <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#93d5a2" />
      <stop offset="100%" stop-color="#359d4d" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity="0.25" />
    </filter>
  </defs>

  <!-- Background Squircle -->
  <rect width="512" height="512" rx="112" fill="url(#bgGrad)" />
  <rect x="3" y="3" width="506" height="506" rx="110" stroke="#359d4d" stroke-width="3" stroke-opacity="0.35" fill="none" />

  <g filter="url(#shadow)">
    <!-- Bridge / Setu Arch -->
    <path d="M 120 380 C 180 300, 332 300, 392 380 C 362 380, 310 335, 256 335 C 202 335, 150 380, 120 380 Z" fill="url(#goldGrad)" />
    
    <!-- Leaves (Agriculture) -->
    <path d="M 256 310 C 190 310, 150 270, 140 230 C 190 230, 240 265, 256 310 Z" fill="url(#leafGrad)" />
    <path d="M 256 310 C 322 310, 362 270, 372 230 C 322 230, 272 265, 256 310 Z" fill="url(#leafGrad)" />

    <!-- Central Wheat Stem -->
    <line x1="256" y1="120" x2="256" y2="360" stroke="url(#goldGrad)" stroke-width="12" stroke-linecap="round" />

    <!-- Top Crown Grain -->
    <ellipse cx="256" cy="115" rx="18" ry="30" fill="url(#goldGrad)" />

    <!-- Grain Pairs -->
    <!-- Level 1 -->
    <ellipse cx="225" cy="155" rx="20" ry="32" transform="rotate(-32 225 155)" fill="url(#goldGrad)" />
    <ellipse cx="287" cy="155" rx="20" ry="32" transform="rotate(32 287 155)" fill="url(#goldGrad)" />

    <!-- Level 2 -->
    <ellipse cx="218" cy="195" rx="22" ry="34" transform="rotate(-36 218 195)" fill="url(#goldGrad)" />
    <ellipse cx="294" cy="195" rx="22" ry="34" transform="rotate(36 294 195)" fill="url(#goldGrad)" />

    <!-- Level 3 -->
    <ellipse cx="215" cy="238" rx="24" ry="36" transform="rotate(-38 215 238)" fill="url(#goldGrad)" />
    <ellipse cx="297" cy="238" rx="24" ry="36" transform="rotate(38 297 238)" fill="url(#goldGrad)" />

    <!-- Level 4 -->
    <ellipse cx="220" cy="280" rx="22" ry="34" transform="rotate(-38 220 280)" fill="url(#goldGrad)" />
    <ellipse cx="292" cy="280" rx="22" ry="34" transform="rotate(38 292 280)" fill="url(#goldGrad)" />
  </g>
</svg>`;

const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

console.log('Generating icons in', publicDir);

// 1. Save SVG
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svgContent, 'utf8');
fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgContent, 'utf8');

// 2. Save 64x64 PNG
fs.writeFileSync(path.join(publicDir, 'pwa-64x64.png'), renderKisanSetuIcon(64, false));

// 3. Save 192x192 PNG
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), renderKisanSetuIcon(192, false));

// 4. Save 512x512 PNG
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), renderKisanSetuIcon(512, false));

// 5. Save 512x512 Maskable PNG
fs.writeFileSync(path.join(publicDir, 'maskable-icon-512x512.png'), renderKisanSetuIcon(512, true));
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), renderKisanSetuIcon(512, true));

// 6. Save Apple Touch Icon (180x180)
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), renderKisanSetuIcon(180, false));
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon-180x180.png'), renderKisanSetuIcon(180, false));

// 7. Save favicon.ico (using 64x64 png format)
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), renderKisanSetuIcon(64, false));

console.log('All PWA icons successfully generated!');
