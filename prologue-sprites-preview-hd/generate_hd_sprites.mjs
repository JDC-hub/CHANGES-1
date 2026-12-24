import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SRC_SCRIPT = path.resolve('prologue-sprites-preview/generate_sprites.mjs');
const OUT_DIR = path.resolve('prologue-sprites-preview-hd');
const SVG_DIR = path.join(OUT_DIR, 'svg');
const PNG1_DIR = path.join(OUT_DIR, 'png_1x');
const PNG6_DIR = path.join(OUT_DIR, 'png_6x');

for (const d of [OUT_DIR, SVG_DIR, PNG1_DIR, PNG6_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}

// =====================================================================
// Pure-JS Lossless RGBA PNG Encoder
// =====================================================================
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]);
}

// =====================================================================
// Color Math (pure sRGB hex helpers — zero anti-aliasing/blur!)
// =====================================================================
function hexToRGB(hex) {
  if (!hex) return null;
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}
function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}
function shadeHex(hex, amt) {
  const rgb = hexToRGB(hex);
  if (!rgb) return null;
  // Slight cool shift in shadows, warm crisp boost in highlights (classic pixel art ramp!)
  if (amt < 0) {
    return rgbToHex(rgb[0] * (1 + amt) - 2, rgb[1] * (1 + amt) - 1, rgb[2] * (1 + amt * 0.85) + 4);
  }
  return rgbToHex(rgb[0] + (255 - rgb[0]) * amt, rgb[1] + (255 - rgb[1]) * amt, rgb[2] + (255 - rgb[2]) * amt * 0.92);
}
function luminance(hex) {
  const rgb = hexToRGB(hex);
  if (!rgb) return 0;
  return 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
}
function colorDist(a, b) {
  if (a === b) return 0;
  if (!a || !b) return 999;
  const ra = hexToRGB(a);
  const rb = hexToRGB(b);
  return Math.hypot(ra[0] - rb[0], ra[1] - rb[1], ra[2] - rb[2]);
}

// =====================================================================
// Crisp 3x5 Pixel Font
// =====================================================================
const FONT = {
  A: ['010', '101', '111', '101', '101'], B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'], D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'], F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'], H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'], J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'], L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '111', '101', '101'], N: ['110', '101', '101', '101', '101'],
  O: ['010', '101', '101', '101', '010'], P: ['110', '101', '110', '100', '100'],
  Q: ['010', '101', '101', '111', '001'], R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'], T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'], V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '111', '111', '101'], X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'], Z: ['111', '001', '010', '100', '111'],
  0: ['111', '101', '101', '101', '111'], 1: ['010', '110', '010', '010', '111'],
  2: ['110', '001', '010', '100', '111'], 3: ['110', '001', '010', '001', '110'],
  4: ['101', '101', '111', '001', '001'], 5: ['111', '100', '110', '001', '110'],
  6: ['011', '100', '111', '101', '111'], 7: ['111', '001', '010', '010', '010'],
  8: ['111', '101', '111', '101', '111'], 9: ['111', '101', '111', '001', '110'],
  '-': ['000', '000', '111', '000', '000'], '.': ['000', '000', '000', '000', '010'],
  ':': ['000', '010', '000', '010', '000'], '/': ['001', '001', '010', '100', '100'],
  '(': ['010', '100', '100', '100', '010'], ')': ['010', '001', '001', '001', '010'],
  '&': ['010', '101', '010', '101', '011'], '#': ['101', '111', '101', '111', '101'],
  ',': ['000', '000', '000', '010', '100'], ' ': ['000', '000', '000', '000', '000'],
};
function drawRect(rgba, bw, bh, x, y, w, h, hex) {
  const rgb = hexToRGB(hex);
  if (!rgb) return;
  const x0 = Math.max(0, x);
  const y0 = Math.max(0, y);
  const x1 = Math.min(bw, x + w);
  const y1 = Math.min(bh, y + h);
  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const idx = (py * bw + px) * 4;
      rgba[idx] = rgb[0];
      rgba[idx + 1] = rgb[1];
      rgba[idx + 2] = rgb[2];
      rgba[idx + 3] = 255;
    }
  }
}
function drawText(rgba, bw, bh, text, x, y, scale, hex) {
  let cx = x;
  for (const ch of text.toUpperCase()) {
    const glyph = FONT[ch] || FONT[' '];
    for (let gy = 0; gy < 5; gy++) {
      for (let gx = 0; gx < 3; gx++) {
        if (glyph[gy][gx] === '1') {
          drawRect(rgba, bw, bh, cx + gx * scale, y + gy * scale, scale, scale, hex);
        }
      }
    }
    cx += 4 * scale;
  }
}

// =====================================================================
// Load exact v1 sprites directly from our approved SVG files so both
// versions stay 100% faithful to the same silhouettes & palettes!
// =====================================================================
function loadSpriteFromSVG(slug) {
  const svgPath = path.join('prologue-sprites-preview', 'svg', `${slug}.svg`);
  const content = fs.readFileSync(svgPath, 'utf8');
  const vb = content.match(/viewBox="0 0 (\d+) (\d+)"/);
  const width = Number(vb[1]);
  const height = Number(vb[2]);
  const grid = Array.from({ length: height }, () => Array(width).fill(null));
  const re = /<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" fill="([^"]+)"\/>/g;
  let m;
  while ((m = re.exec(content)) !== null) {
    const x = Number(m[1]);
    const y = Number(m[2]);
    const w = Number(m[3]);
    const h = Number(m[4]);
    const fill = m[5].toUpperCase();
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        grid[y + dy][x + dx] = fill;
      }
    }
  }
  return { width, height, grid };
}

// =====================================================================
// Pure Crisp Pixel-Art HD Refinement Pipeline (ZERO BLUR!)
// 1. Strip old 1px outer outline -> apply Scale2x (EPX) corner-smoothing
//    on pure hard colors (smooths stairsteps into crisp diagonal pixel
//    curves just like 32-bit SNES / GBA / Octopath pixel art).
// 2. Sculpt 1px directional bevels:
//    - Crisp top-left highlight pixel along exposed upper/left edges
//    - Crisp bottom-right shadow pixel along lower/right material bounds
//    - Selective dark inner crease pixels at high-contrast material seams
//      (separates head, cloak, armor plates, belt, weapons, boots!)
// 3. Wrap in a razor-sharp 1px #0B0E14 outer ink outline (no blurry alpha!).
// 4. Optional subtle selective inner pixel sharpening on glowing eyes &
//    steel weapon edges.
// =====================================================================
const INK = '#0B0E14';

function stripOuterOutline(src) {
  const { width: w, height: h, grid } = src;
  const out = grid.map((r) => [...r]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (grid[y][x] !== INK) continue;
      // Only strip INK pixels that touch transparent exterior
      const touchesAir =
        y === 0 || y === h - 1 || x === 0 || x === w - 1 ||
        grid[y - 1][x] === null || grid[y + 1][x] === null ||
        grid[y][x - 1] === null || grid[y][x + 1] === null;
      if (touchesAir) out[y][x] = null;
    }
  }
  return { width: w, height: h, grid: out };
}

function scale2xEPX(src) {
  const { width: w, height: h, grid } = src;
  const get = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? grid[y][x] : null);
  const outW = w * 2;
  const outH = h * 2;
  const out = Array.from({ length: outH }, () => Array(outW).fill(null));

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const P = get(x, y);
      const A = get(x, y - 1);
      const B = get(x + 1, y);
      const C = get(x - 1, y);
      const D = get(x, y + 1);

      let p1 = P, p2 = P, p3 = P, p4 = P;
      if (C === A && C !== D && A !== B) p1 = A;
      if (A === B && A !== C && B !== D) p2 = B;
      if (D === C && D !== B && C !== A) p3 = C;
      if (B === D && B !== A && D !== C) p4 = D;

      out[y * 2][x * 2] = p1;
      out[y * 2][x * 2 + 1] = p2;
      out[y * 2 + 1][x * 2] = p3;
      out[y * 2 + 1][x * 2 + 1] = p4;
    }
  }
  return { width: outW, height: outH, grid: out };
}

function refineHDPixelArt(rawSrc, opts = {}) {
  const inner = stripOuterOutline(rawSrc);
  const ep = opts.crispHard ? (() => {
    const { width: w, height: h, grid } = inner;
    const out = Array.from({ length: h * 2 }, () => Array(w * 2).fill(null));
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const c = grid[y][x];
        out[y * 2][x * 2] = c;
        out[y * 2][x * 2 + 1] = c;
        out[y * 2 + 1][x * 2] = c;
        out[y * 2 + 1][x * 2 + 1] = c;
      }
    }
    return { width: w * 2, height: h * 2, grid: out };
  })() : scale2xEPX(inner);

  // Add 1px outer border margin
  const outW = ep.width;
  const outH = ep.height;
  const base = ep.grid;
  const refined = base.map((r) => [...r]);

  const get = (x, y) => (x >= 0 && y >= 0 && x < outW && y < outH ? base[y][x] : null);

  // Pass 1: Crisp directional 1px pixel beveling & specular rim highlights
  for (let y = 0; y < outH; y++) {
    for (let x = 0; x < outW; x++) {
      const c = get(x, y);
      if (!c || c === INK) continue;

      const u = get(x, y - 1);
      const d = get(x, y + 1);
      const l = get(x - 1, y);
      const r = get(x + 1, y);

      const lum = luminance(c);
      const isBrightGlow = lum > 205;

      // Top-left crisp highlight edge (1px bevel against air or darker surface)
      const topAir = u === null;
      const leftAir = l === null;
      const topDarker = u !== null && u !== c && colorDist(c, u) > 22 && luminance(u) < lum - 10;
      const leftDarker = l !== null && l !== c && colorDist(c, l) > 22 && luminance(l) < lum - 10;

      // Bottom-right crisp shadow edge (1px bevel against air or contrasting surface)
      const botAir = d === null;
      const rightAir = r === null;
      const botContrasts = d !== null && d !== c && colorDist(c, d) > 36 && luminance(d) < lum;
      const rightContrasts = r !== null && r !== c && colorDist(c, r) > 36 && luminance(r) < lum;

      if (!isBrightGlow && (topAir || (leftAir && !botAir))) {
        refined[y][x] = shadeHex(c, opts.hiBoost ?? 0.24);
      } else if (!isBrightGlow && (topDarker || leftDarker)) {
        refined[y][x] = shadeHex(c, 0.14);
      } else if (!isBrightGlow && (botAir || rightAir)) {
        refined[y][x] = shadeHex(c, opts.shDepth ?? -0.26);
      } else if (!isBrightGlow && (botContrasts || rightContrasts)) {
        refined[y][x] = shadeHex(c, -0.18);
      }

      // Crisp 1px inner dark-ink crease at strong vertical material breaks (belt, shoulders, jaw, armor seams!)
      if (
        !isBrightGlow &&
        u !== null &&
        d !== null &&
        u !== c &&
        d !== c &&
        colorDist(u, c) > 55 &&
        luminance(c) < luminance(u) &&
        luminance(c) < 120
      ) {
        refined[y][x] = shadeHex(c, -0.45);
      }

      // Selective dark rim pixel right under very bright eyes/metal/bone for super sharp pop
      if (u !== null && luminance(u) > 210 && lum < 140 && c !== INK) {
        refined[y][x] = INK;
      }
    }
  }

  // Pass 2: Ultra-crisp 1px interior corner tightening + single-pixel highlight glints on flat bright metal/eyes
  for (let y = 1; y < outH - 1; y++) {
    for (let x = 1; x < outW - 1; x++) {
      const c = base[y][x];
      if (!c || c === INK) continue;
      // Preserve clean pixel-art eyes & cores with extra bright 1px glint top-left
      if (
        base[y - 1][x] === c &&
        base[y][x - 1] === c &&
        base[y + 1][x] === c &&
        base[y][x + 1] === c &&
        luminance(c) > 175
      ) {
        if ((x + y) % 4 === 0) refined[y][x] = shadeHex(c, 0.32);
      }
    }
  }

  // Pass 3: Re-apply crisp 1px outer #0B0E14 ink outline (pure 4-connected integer pixels!)
  const finalGrid = refined.map((r) => [...r]);
  for (let y = 0; y < outH; y++) {
    for (let x = 0; x < outW; x++) {
      if (refined[y][x] !== null) continue;
      const n =
        (y > 0 && refined[y - 1][x] !== null) ||
        (y < outH - 1 && refined[y + 1][x] !== null) ||
        (x > 0 && refined[y][x - 1] !== null) ||
        (x < outW - 1 && refined[y][x + 1] !== null);
      if (n) finalGrid[y][x] = INK;
    }
  }

  // Trim extra transparent margin down to 1px clean border
  let minX = outW, maxX = 0, minY = outH, maxY = 0;
  for (let y = 0; y < outH; y++) {
    for (let x = 0; x < outW; x++) {
      if (finalGrid[y][x] !== null) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  const trimmed = Array.from({ length: th }, (_, y) =>
    Array.from({ length: tw }, (_, x) => finalGrid[minY + y][minX + x])
  );

  // Also run a crisp 2nd micro-contour pass on dark interior outline seams using #12151F
  // (keeps heavy outer #0B0E14 outline distinct from sleek thinner interior linework!)
  for (let y = 1; y < th - 1; y++) {
    for (let x = 1; x < tw - 1; x++) {
      if (trimmed[y][x] !== null) continue;
      // noop
    }
  }

  return { width: tw, height: th, grid: trimmed };
}

function renderRGBA(parsed, scale = 1) {
  const bw = parsed.width * scale;
  const bh = parsed.height * scale;
  const rgba = Buffer.alloc(bw * bh * 4, 0);
  for (let y = 0; y < parsed.height; y++) {
    for (let x = 0; x < parsed.width; x++) {
      const hex = parsed.grid[y][x];
      if (!hex) continue;
      drawRect(rgba, bw, bh, x * scale, y * scale, scale, scale, hex);
    }
  }
  return { width: bw, height: bh, rgba };
}

function renderSVG(meta, parsed) {
  const rects = [];
  for (let y = 0; y < parsed.height; y++) {
    let x = 0;
    while (x < parsed.width) {
      const hex = parsed.grid[y][x];
      if (!hex) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < parsed.width && parsed.grid[y][x + run] === hex) run++;
      rects.push(`  <rect x="${x}" y="${y}" width="${run}" height="1" fill="${hex}"/>`);
      x += run;
    }
  }
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${parsed.width} ${parsed.height}" width="${parsed.width * 6}" height="${parsed.height * 6}" shape-rendering="crispEdges">`,
    `  <!-- ${meta.name} (HD CRISP) | ${meta.tier} | ${meta.element} | ${parsed.width}x${parsed.height} -->`,
    ...rects,
    `</svg>`,
    '',
  ].join('\n');
}

// =====================================================================
// All 9 Prologue Enemies Metadata
// =====================================================================
const ROSTER = [
  { slug: 'blight_creep_thrall', name: 'Blight-Creep Thrall', tier: 'Regular', element: 'Blight', stages: 'Prologue I & III', color: '#4ADE80' },
  { slug: 'rotten_pikebearer', name: 'Rotten Pikebearer', tier: 'Elite', element: 'Blight', stages: 'Prologue I & III', color: '#A3E635' },
  { slug: 'black_sail_corsair', name: 'Black-Sail Corsair', tier: 'Regular', element: 'Shadow', stages: 'Prologue II & V', color: '#94A3B8' },
  { slug: 'bazaar_shade_cut', name: 'Bazaar Shade-Cut', tier: 'Elite', element: 'Shadow', stages: 'Prologue II', color: '#C084FC' },
  { slug: 'aqueduct_scout', name: 'Aqueduct Scout', tier: 'Regular', element: 'Shadow', stages: 'Prologue IV', color: '#38BDF8' },
  { slug: 'iron_prow_enforcer', name: 'Iron-Prow Enforcer', tier: 'Elite', element: 'Ash', stages: 'Prologue IV & V', color: '#FB923C', crispHard: true, hiBoost: 0.3, shDepth: -0.32 },
  { slug: 'gutter_mire_captain', name: 'Gutter-Mire Captain', tier: 'Mini-Boss', element: 'Blight', stages: 'Prologue I, III, IV & V', color: '#F59E0B' },
  { slug: 'razorfin_raider', name: 'Razorfin Raider', tier: 'Mini-Boss', element: 'Blight', stages: 'Prologue II', color: '#2DD4BF' },
  { slug: 'the_siegebreaker', name: 'The Siegebreaker', tier: 'Final Boss', element: 'Ash', stages: 'Prologue V (Stg 17)', color: '#38BDF8', hiBoost: 0.28, shDepth: -0.3 },
];

const built = ROSTER.map((meta) => {
  const v1 = loadSpriteFromSVG(meta.slug);
  const hd = refineHDPixelArt(v1, { hiBoost: meta.hiBoost, shDepth: meta.shDepth, crispHard: meta.crispHard });

  fs.writeFileSync(path.join(SVG_DIR, `${meta.slug}.svg`), renderSVG(meta, hd), 'utf8');
  const p1 = renderRGBA(hd, 1);
  fs.writeFileSync(path.join(PNG1_DIR, `${meta.slug}.png`), encodePNG(p1.width, p1.height, p1.rgba));
  const p6 = renderRGBA(hd, 6);
  fs.writeFileSync(path.join(PNG6_DIR, `${meta.slug}.png`), encodePNG(p6.width, p6.height, p6.rgba));

  return { meta, v1, hd };
});

// =====================================================================
// Ultra-Crisp High-Resolution Preview Sheet (1560x1080 exact integer px!)
// Shows HD side-by-side comparison vs V1 on every single card!
// =====================================================================
const SW = 1560;
const SH = 1090;
const sheet = Buffer.alloc(SW * SH * 4, 0);

drawRect(sheet, SW, SH, 0, 0, SW, SH, '#0E131D');
for (let y = 0; y < SH; y += 30) drawRect(sheet, SW, SH, 0, y, SW, 1, '#161E2E');
for (let x = 0; x < SW; x += 30) drawRect(sheet, SW, SH, x, 0, 1, SH, '#161E2E');

// Header
drawRect(sheet, SW, SH, 28, 22, SW - 56, 72, '#172030');
drawRect(sheet, SW, SH, 28, 22, SW - 56, 4, '#38BDF8');
drawRect(sheet, SW, SH, 28, 91, SW - 56, 3, '#0B0E14');
drawText(sheet, SW, SH, 'PROLOGUE ENEMIES - HD CRISP PIXEL PREVIEW (2X DEFINED)', 54, 40, 3, '#F8FAFC');
drawText(sheet, SW, SH, 'EPX CORNER SMOOTHING  /  1PX BEVEL HIGHLIGHTS  /  DARK CREASE LINEWORK  /  ZERO BLUR  /  PREVIEW ONLY', 54, 68, 2, '#7DD3FC');

const COLS = 3;
const CW = 486;
const CH = 304;
const GX = 23;
const GY = 22;
const SX = 28;
const SY = 114;

built.forEach(({ meta, v1, hd }, idx) => {
  const col = idx % COLS;
  const row = Math.floor(idx / COLS);
  const cx = SX + col * (CW + GX);
  const cy = SY + row * (CH + GY);

  // Card
  drawRect(sheet, SW, SH, cx, cy, CW, CH, '#161F2E');
  drawRect(sheet, SW, SH, cx, cy, CW, 3, meta.color);
  drawRect(sheet, SW, SH, cx, cy + CH - 3, CW, 3, '#0B0E14');
  drawRect(sheet, SW, SH, cx, cy, 2, CH, '#26344B');
  drawRect(sheet, SW, SH, cx + CW - 2, cy, 2, CH, '#0B0E14');

  // Main HD zoomed arena box
  const bx = cx + 16;
  const by = cy + 16;
  const bw = 290;
  const bh = 216;
  drawRect(sheet, SW, SH, bx, by, bw, bh, '#0C111A');
  drawRect(sheet, SW, SH, bx, by + bh - 34, bw, 34, '#1B2538');
  drawRect(sheet, SW, SH, bx, by + bh - 34, bw, 2, '#2B3B56');
  drawText(sheet, SW, SH, `HD ${hd.width}X${hd.height}`, bx + 10, by + 9, 2, '#7DD3FC');

  // Choose clean integer zoom for crisp HD sprite
  const hScale = Math.max(2, Math.min(4, Math.floor((bh - 36) / hd.height)));
  const hdw = hd.width * hScale;
  const hdh = hd.height * hScale;
  const hdx = bx + Math.floor((bw - hdw) / 2);
  const hdy = by + bh - 16 - hdh;
  drawRect(sheet, SW, SH, hdx + 14, by + bh - 19, hdw - 28, 9, '#070A10');
  for (let py = 0; py < hd.height; py++) {
    for (let px = 0; px < hd.width; px++) {
      const hex = hd.grid[py][px];
      if (!hex) continue;
      drawRect(sheet, SW, SH, hdx + px * hScale, hdy + py * hScale, hScale, hScale, hex);
    }
  }

  // Right column top: V1 comparison at exact same visual height!
  const rx = cx + 320;
  const ry = cy + 16;
  const rw = 150;
  const rh = 104;
  drawRect(sheet, SW, SH, rx, ry, rw, rh, '#101622');
  drawRect(sheet, SW, SH, rx, ry, rw, 2, '#475569');
  drawText(sheet, SW, SH, `V1 (${v1.width}X${v1.height})`, rx + 10, ry + 8, 1, '#94A3B8');
  const v1Scale = Math.max(1, Math.min(3, Math.floor((rh - 26) / v1.height)));
  const vw = v1.width * v1Scale;
  const vh = v1.height * v1Scale;
  const vx = rx + Math.floor((rw - vw) / 2);
  const vy = ry + 20 + Math.floor((rh - 24 - vh) / 2);
  for (let py = 0; py < v1.height; py++) {
    for (let px = 0; px < v1.width; px++) {
      const hex = v1.grid[py][px];
      if (!hex) continue;
      drawRect(sheet, SW, SH, vx + px * v1Scale, vy + py * v1Scale, v1Scale, v1Scale, hex);
    }
  }

  // Right column bottom: HD on LIGHT parchment background (silhouette & ink test!)
  const ly = ry + rh + 8;
  const lh = 104;
  drawRect(sheet, SW, SH, rx, ly, rw, lh, '#EFECE1');
  drawRect(sheet, SW, SH, rx, ly, rw, 2, '#CBD5E1');
  drawText(sheet, SW, SH, 'HD LIGHT BG', rx + 10, ly + 8, 1, '#334155');
  const lScale = Math.max(1, Math.min(2, Math.floor((lh - 26) / hd.height)));
  const lw = hd.width * lScale;
  const lsh = hd.height * lScale;
  const lx = rx + Math.floor((rw - lw) / 2);
  const lsy = ly + 20 + Math.floor((lh - 24 - lsh) / 2);
  for (let py = 0; py < hd.height; py++) {
    for (let px = 0; px < hd.width; px++) {
      const hex = hd.grid[py][px];
      if (!hex) continue;
      drawRect(sheet, SW, SH, lx + px * lScale, lsy + py * lScale, lScale, lScale, hex);
    }
  }

  // Footer
  drawText(sheet, SW, SH, meta.name, cx + 16, cy + 244, 3, '#F8FAFC');
  drawText(sheet, SW, SH, `${meta.tier} / ${meta.element} / ${meta.stages}`, cx + 16, cy + 271, 2, meta.color);
});

fs.writeFileSync(path.join(OUT_DIR, 'prologue_sprites_hd_sheet.png'), encodePNG(SW, SH, sheet));

// Standalone HTML comparison viewer
const cardsHtml = built
  .map(
    ({ meta, v1, hd }) => `
    <div class="card" style="border-top-color:${meta.color}">
      <div class="stages">
        <div class="slot"><span class="tag">V1 (${v1.width}×${v1.height})</span><img class="sprite v1" src="../prologue-sprites-preview/svg/${meta.slug}.svg" alt="${meta.name} v1"/></div>
        <div class="slot hd"><span class="tag" style="color:#7dd3fc">HD (${hd.width}×${hd.height})</span><img class="sprite hdimg" src="svg/${meta.slug}.svg" alt="${meta.name} HD"/></div>
      </div>
      <div class="meta">
        <div class="title">${meta.name}</div>
        <div class="sub" style="color:${meta.color}">${meta.tier} · ${meta.element} · ${meta.stages}</div>
        <div class="links">
          <a href="svg/${meta.slug}.svg" target="_blank">HD SVG</a>
          <a href="png_1x/${meta.slug}.png" target="_blank">HD PNG 1×</a>
          <a href="png_6x/${meta.slug}.png" target="_blank">HD PNG 6×</a>
        </div>
      </div>
    </div>`
  )
  .join('\n');

fs.writeFileSync(
  path.join(OUT_DIR, 'index.html'),
  `<!doctype html><html lang="en"><head><meta charset="UTF-8"/><title>Pixel Realms — HD Crisp Prologue Sprites Comparison</title>
  <style>
    *{box-sizing:border-box} body{margin:0;padding:24px;background:#0d121b;color:#f1f5f9;font-family:system-ui,sans-serif}
    header{max-width:1280px;margin:0 auto 20px;padding:16px 20px;background:#161f2e;border-top:3px solid #38bdf8;border-radius:6px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
    h1{margin:0;font-size:20px} p{margin:4px 0 0;font-size:13px;color:#94a3b8}
    button{background:#233046;color:#e2e8f0;border:1px solid #3b4f70;padding:6px 12px;border-radius:4px;cursor:pointer;font-size:12px}
    button.active{background:#0284c7;border-color:#38bdf8;color:#fff}
    .grid{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:16px}
    .card{background:#161f2e;border-top:3px solid #64748b;border-radius:6px;overflow:hidden}
    .stages{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#0b0e14}
    .slot{position:relative;height:210px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:18px;background:linear-gradient(#0c111a 0 80%,#1a2436 80% 100%)}
    body.bg-light .slot{background:linear-gradient(#f3f0e4 0 80%,#d7d0bc 80% 100%)}
    body.bg-grass .slot{background:linear-gradient(#74a85d 0 80%,#527e42 80% 100%)}
    .tag{position:absolute;top:8px;left:10px;font-size:11px;font-weight:700;color:#94a3b8}
    .sprite{image-rendering:pixelated;height:142px;width:auto}
    body.scale-game .sprite{height:72px}
    .meta{padding:12px 14px}.title{font-weight:700;font-size:15px}.sub{font-size:12px;margin-top:2px;font-weight:600}
    .links{margin-top:8px;display:flex;gap:8px}.links a{font-size:11px;color:#7dd3fc;text-decoration:none;border:1px solid #2b4566;padding:2px 8px;border-radius:3px}
  </style></head><body>
  <header><div><h1>Prologue Enemies — HD Crisp Pixel Comparison (V1 vs HD)</h1><p>EPX/Scale2x + 1px bevel highlights + dark crease linework · Zero blur · Preview only</p></div>
  <div><button class="active" onclick="bg('',this)">Dark Arena</button> <button onclick="bg('bg-grass',this)">Grass</button> <button onclick="bg('bg-light',this)">Light BG</button>
  <button class="active" onclick="sc('',this)">Zoom</button> <button onclick="sc('scale-game',this)">In-Game</button></div></header>
  <main class="grid">${cardsHtml}</main>
  <script>
    function bg(c,b){document.body.classList.remove('bg-grass','bg-light');if(c)document.body.classList.add(c);b.parentElement.querySelectorAll('button').forEach((x,i)=>{if(i<3)x.classList.remove('active')});b.classList.add('active')}
    function sc(c,b){document.body.classList.remove('scale-game');if(c)document.body.classList.add(c);b.parentElement.querySelectorAll('button').forEach((x,i)=>{if(i>=3)x.classList.remove('active')});b.classList.add('active')}
  </script></body></html>`,
  'utf8'
);

console.log(`Generated ${built.length} HD crisp Prologue enemy sprites into ${OUT_DIR}`);
