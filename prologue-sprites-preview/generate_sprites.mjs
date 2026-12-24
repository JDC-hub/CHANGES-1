import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT_DIR = path.resolve('prologue-sprites-preview');
const SVG_DIR = path.join(OUT_DIR, 'svg');
const PNG1_DIR = path.join(OUT_DIR, 'png_1x');
const PNG8_DIR = path.join(OUT_DIR, 'png_8x');

for (const d of [OUT_DIR, SVG_DIR, PNG1_DIR, PNG8_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}

// =====================================================================
// Minimal Pure-JS Lossless RGBA PNG Encoder (no external deps needed)
// =====================================================================
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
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
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter type None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function hexToRGBA(hex) {
  if (!hex) return [0, 0, 0, 0];
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
    h.length === 8 ? parseInt(h.slice(6, 8), 16) : 255,
  ];
}

// =====================================================================
// Crisp 5x7 Pixel Bitmap Font (for labeling the sprite preview sheet)
// =====================================================================
const FONT_3X5 = {
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '111', '101', '101'],
  N: ['110', '101', '101', '101', '101'],
  O: ['010', '101', '101', '101', '010'],
  P: ['110', '101', '110', '100', '100'],
  Q: ['010', '101', '101', '111', '001'],
  R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '111', '111', '101'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
  0: ['111', '101', '101', '101', '111'],
  1: ['010', '110', '010', '010', '111'],
  2: ['110', '001', '010', '100', '111'],
  3: ['110', '001', '010', '001', '110'],
  4: ['101', '101', '111', '001', '001'],
  5: ['111', '100', '110', '001', '110'],
  6: ['011', '100', '111', '101', '111'],
  7: ['111', '001', '010', '010', '010'],
  8: ['111', '101', '111', '101', '111'],
  9: ['111', '101', '111', '001', '110'],
  '-': ['000', '000', '111', '000', '000'],
  '.': ['000', '000', '000', '000', '010'],
  ':': ['000', '010', '000', '010', '000'],
  '/': ['001', '001', '010', '100', '100'],
  '(': ['010', '100', '100', '100', '010'],
  ')': ['010', '001', '001', '001', '010'],
  '&': ['010', '101', '010', '101', '011'],
  '#': ['101', '111', '101', '111', '101'],
  ',': ['000', '000', '000', '010', '100'],
  '·': ['000', '000', '010', '000', '000'],
  ' ': ['000', '000', '000', '000', '000'],
};

function drawRect(rgba, bw, bh, x, y, w, h, hex) {
  const [r, g, b, a] = hexToRGBA(hex);
  const x0 = Math.max(0, x);
  const y0 = Math.max(0, y);
  const x1 = Math.min(bw, x + w);
  const y1 = Math.min(bh, y + h);
  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const idx = (py * bw + px) * 4;
      if (a === 255) {
        rgba[idx] = r;
        rgba[idx + 1] = g;
        rgba[idx + 2] = b;
        rgba[idx + 3] = 255;
      } else if (a > 0) {
        const sa = a / 255;
        rgba[idx] = Math.round(r * sa + rgba[idx] * (1 - sa));
        rgba[idx + 1] = Math.round(g * sa + rgba[idx + 1] * (1 - sa));
        rgba[idx + 2] = Math.round(b * sa + rgba[idx + 2] * (1 - sa));
        rgba[idx + 3] = Math.max(rgba[idx + 3], a);
      }
    }
  }
}

function drawText(rgba, bw, bh, text, x, y, scale, hex) {
  const up = text.toUpperCase();
  let cx = x;
  for (const ch of up) {
    const glyph = FONT_3X5[ch] || FONT_3X5[' '];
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

function measureText(text, scale) {
  return Math.max(0, text.length * 4 * scale - scale);
}

// =====================================================================
// Exact Pixel-Grid Sprite Helper with Optional Auto-Outline
// =====================================================================
function parseAndOutline(sprite) {
  const rows = sprite.grid;
  const h = rows.length;
  const w = rows[0].length;
  for (let y = 0; y < h; y++) {
    if (rows[y].length !== w) {
      throw new Error(`Sprite "${sprite.name}" row ${y} width ${rows[y].length} != ${w}`);
    }
  }

  // Pad by 1px on all sides for crisp outer outline when autoOutline is true
  const pad = sprite.autoOutline === false ? 0 : 1;
  const outW = w + pad * 2;
  const outH = h + pad * 2;
  const grid = Array.from({ length: outH }, () => Array(outW).fill(null));

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ch = rows[y][x];
      if (ch === '.' || ch === ' ') continue;
      const color = sprite.palette[ch];
      if (!color) {
        throw new Error(`Sprite "${sprite.name}" unknown pixel "${ch}" at (${x},${y})`);
      }
      grid[y + pad][x + pad] = color;
    }
  }

  if (sprite.autoOutline !== false) {
    const ink = sprite.outlineColor || '#0B0E14';
    const outlineCoords = [];
    for (let y = 0; y < outH; y++) {
      for (let x = 0; x < outW; x++) {
        if (grid[y][x] !== null) continue;
        // 4-connected crisp pixel outline
        const n =
          (y > 0 && grid[y - 1][x] !== null) ||
          (y < outH - 1 && grid[y + 1][x] !== null) ||
          (x > 0 && grid[y][x - 1] !== null) ||
          (x < outW - 1 && grid[y][x + 1] !== null);
        if (n) outlineCoords.push([x, y]);
      }
    }
    for (const [x, y] of outlineCoords) {
      grid[y][x] = ink;
    }
  }

  return { width: outW, height: outH, grid };
}

function renderSpriteRGBA(parsed, scale = 1) {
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

function renderSpriteSVG(sprite, parsed) {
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
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${parsed.width} ${parsed.height}" width="${parsed.width * 8}" height="${parsed.height * 8}" shape-rendering="crispEdges">`,
    `  <!-- ${sprite.name} | ${sprite.tier} | ${sprite.element} | ${parsed.width}x${parsed.height} -->`,
    ...rects,
    `</svg>`,
    '',
  ].join('\n');
}

// =====================================================================
// ALL 9 UNIQUE PROLOGUE ENEMIES (exact hand-crafted pixel art)
// Style: Bold #0B0E14 1px outline, compact chibi/16-bit proportions,
//        tight 3-4 shade color ramps, crisp readable silhouettes.
// =====================================================================
const PROLOGUE_SPRITES = [
  // -----------------------------------------------------------------
  // 1. BLIGHT-CREEP THRALL (Regular · Blight · Prologue I & III)
  // -----------------------------------------------------------------
  {
    slug: 'blight_creep_thrall',
    name: 'Blight-Creep Thrall',
    tier: 'Regular',
    element: 'Blight',
    stages: 'Prologue I & III',
    badgeColor: '#4ADE80',
    palette: {
      k: '#0B0E14',
      h: '#554869', // hood highlight
      m: '#392E4A', // cloak mid
      d: '#231B30', // cloak shadow
      w: '#7A5434', // staff wood mid
      W: '#A07046', // staff wood hi
      s: '#F2E8CC', // skull light
      S: '#C4B796', // skull shadow
      g: '#84CC16', // blight eye / drip glow
      G: '#E2FF8A', // blight hot core
      b: '#6B4226', // belt/boot leather
      B: '#422614', // boot shadow
    },
    grid: [
      '..........hhhh........',
      '.........hmmmmh.......',
      '..ss....hmmmmmmh......',
      '.sSSs..hmmmddmmmd.....',
      '.skks..hmmkkkkmmmd....',
      '..SSg..hmkkGgkGkmmd...',
      '..wW...hmkkggkggmmd...',
      '..wW...hmmkkkkkmmmd...',
      '..wW....hmmmmmmmmd....',
      '..wW...hhmmmmmmdmd....',
      '..wW..hmmhmmmmdmmd....',
      '..wWhhmh.hmmmmd.mmd...',
      '..dmwh...hmmmmmd.md...',
      '..dmwh...hbbbbbd.mmd..',
      '..wW.....dmmmmmmdmd...',
      '..wW....hmmmddmmmd....',
      '..wW...hmmmdddmmmmd...',
      '..wW...hmmm.dd.mmmd...',
      '..wW..dmmm..dd..mmmd..',
      '..wW..dmd...d...dmd...',
      '..wW...bbB......bbB...',
      '..wW...BBB......BBB...',
    ],
  },

  // -----------------------------------------------------------------
  // 2. ROTTEN PIKEBEARER (Elite · Blight · Prologue I & III)
  // -----------------------------------------------------------------
  {
    slug: 'rotten_pikebearer',
    name: 'Rotten Pikebearer',
    tier: 'Elite',
    element: 'Blight',
    stages: 'Prologue I & III',
    badgeColor: '#A3E635',
    palette: {
      k: '#0B0E14',
      s: '#F2E8CE', // bone highlight
      m: '#CFC2A3', // bone mid
      d: '#9C8E73', // bone shadow
      g: '#84CC16', // toxic blight glow
      G: '#D9F99D', // bright blight tip
      p: '#675285', // purple cloak hi
      P: '#473661', // cloak mid
      v: '#2B203B', // cloak shadow
      i: '#CBD5E1', // pike steel hi
      I: '#7A8C9E', // pike steel mid
      r: '#6B442A', // pike wood shaft
      R: '#8F5E3A', // shaft hi
      a: '#7C8B99', // iron pauldron hi
      A: '#485461', // armor shadow
    },
    grid: [
      '..i...................',
      '.iiI..................',
      '.iGiI.....sssss.......',
      'iigII....sssssmm......',
      '.iIgI...sssmmmmm......',
      '..rR....smkGkmkGm.....',
      '..rR....smkkmkkkm.....',
      '..rR.....smdkmdm......',
      '..rR....aa.mdm.aa.....',
      '..rR...aAappPppaAa....',
      '..rR..aaApPPpPPpaAa...',
      '..rR..mRppPPgPPpvAm...',
      '..rR..dR.pPPpPPvv.d...',
      '..rR..rR.vPPvPPvv.....',
      '..rR..rR.rrRRrRrr.....',
      '..rR.....vPPpPPvv.....',
      '..rR....vPPg.PPvv.....',
      '..rR....vPP..gPPv.....',
      '..rR....vP....vPv.....',
      '..rR....sA....sA......',
      '..rR...AAm...AAm......',
      '..rR...AAA...AAA......',
    ],
  },

  // -----------------------------------------------------------------
  // 3. BLACK-SAIL CORSAIR (Regular · Shadow · Prologue II & V)
  // -----------------------------------------------------------------
  {
    slug: 'black_sail_corsair',
    name: 'Black-Sail Corsair',
    tier: 'Regular',
    element: 'Shadow',
    stages: 'Prologue II & V',
    badgeColor: '#94A3B8',
    palette: {
      k: '#0B0E14',
      t: '#4A5568', // tricorne hi
      T: '#2B3445', // tricorne mid
      c: '#1B2230', // dark coat
      C: '#334155', // coat hi
      r: '#E04848', // crimson bandana/sash hi
      R: '#992424', // crimson shadow
      s: '#F2C195', // skin hi
      S: '#CC9266', // skin shadow
      e: '#161B22', // eyes
      p: '#F1F5F9', // skull pin / cutlass edge
      P: '#94A3B8', // steel mid
      b: '#FBBF24', // gold trim / buckle / hilt
      B: '#B45309', // gold shadow
      w: '#6B4226', // boot leather
      W: '#422614', // boot shadow
    },
    grid: [
      '.......ttTTTTT........',
      '......tTTTppTTT.......',
      '.....tTTTppTTTTT......',
      '....tTbTTTTTTTTTbT....',
      '.....tTTTTTTTTTTT.....',
      '......rrrrrrrrRr......',
      '.......ssssssssrr.....',
      '.......skeskess.R.....',
      '.......sssSSsss.......',
      '........SSssSS........',
      '..p....CCTbbTCC.......',
      '.ppP...CTcTTcTC.......',
      '.pPP..sCTcTTcTCs......',
      '..PP.sbCTcTTcTCT......',
      '...PB.crrRbRRrrc......',
      '...B..cCTcTTcTCc......',
      '......cTT.cc.TTc......',
      '......cT..cc..Tc......',
      '......wW......wW......',
      '......ww......ww......',
      '.....WWw......wWW.....',
    ],
  },

  // -----------------------------------------------------------------
  // 4. BAZAAR SHADE-CUT (Elite · Shadow · Prologue II)
  // -----------------------------------------------------------------
  {
    slug: 'bazaar_shade_cut',
    name: 'Bazaar Shade-Cut',
    tier: 'Elite',
    element: 'Shadow',
    stages: 'Prologue II',
    badgeColor: '#C084FC',
    palette: {
      k: '#0B0E14',
      h: '#57437A', // hood hi
      m: '#33244D', // cloak mid
      d: '#1E142E', // cloak shadow
      v: '#A855F7', // scarf hi
      V: '#7E22CE', // scarf mid
      e: '#F5D0FE', // glowing eyes core
      E: '#C084FC', // eye halo
      b: '#F1F5F9', // dagger steel hi
      B: '#94A3B8', // dagger mid
      g: '#6B4226', // leather harness
      G: '#422614', // leather shadow
    },
    grid: [
      '..........hh..........',
      '.........hmmh.........',
      '........hmmmmm........',
      '.......hmmmmmmd.......',
      '......hmmkkkkkmd......',
      '......hmkEeEkEmd......',
      '......hmvvvvvvmdv.....',
      '.......dVVvvVVmdVv....',
      '......hhmmvvmmh..v....',
      '.....hmmmgmmgmmh......',
      '....hmmmdmggmdmmd.....',
      '.pp.hmd.dmmmmmd..pp...',
      '.bB.mmd.dmGGmmd..Bb...',
      '.bBgmm..dmVVmmd..mmgB.',
      '..Bgm...dmvvvmd...mg..',
      '..G.....dmd.dmd....G..',
      '........dmd.dmd.......',
      '........dm...md.......',
      '.......dmv...vmd......',
      '.......gmG...gmG......',
      '.......GGG...GGG......',
    ].map((r) => r.replace(/p/g, 'b')),
  },

  // -----------------------------------------------------------------
  // 5. AQUEDUCT SCOUT (Regular · Shadow · Prologue IV)
  // -----------------------------------------------------------------
  {
    slug: 'aqueduct_scout',
    name: 'Aqueduct Scout',
    tier: 'Regular',
    element: 'Shadow',
    stages: 'Prologue IV',
    badgeColor: '#38BDF8',
    palette: {
      k: '#0B0E14',
      h: '#64798A', // slate hood hi
      m: '#425361', // cloak mid
      d: '#28333D', // cloak shadow
      s: '#EBC094', // skin
      S: '#C49062', // skin shadow
      e: '#161B22', // eyes
      l: '#FEF08A', // lantern bright core
      L: '#F59E0B', // lantern amber
      c: '#67E8F9', // cyan light bounce
      w: '#7C5438', // leather hi
      W: '#4E321F', // leather shadow
      b: '#94A3B8', // iron frame / hilt
      B: '#E2E8F0', // dirk steel
    },
    grid: [
      '........hhhhh.........',
      '.......hmmmmmh........',
      '......hmmmmmmmd.......',
      '.....hmmkkkkmmmd......',
      '.....hmkskeksmmd......',
      '.....hmksSSssmmd......',
      '......hmccmmmmm.......',
      '.....hcmwwbwwmmd......',
      '..bb.cmwWWwWmmdm......',
      '.bLlbcmmwmmmmmmd..B...',
      '.blLbcmmwmmwmmmd.Bb...',
      '.bLlbcmmwwWWmmmwBb....',
      '..bb..dmmmmdmmmdW.....',
      '......dmmmmdmmd.......',
      '......dmmd.dmmd.......',
      '......dmd...dmd.......',
      '......wWm...wWm.......',
      '......WWW...WWW.......',
    ],
  },

  // -----------------------------------------------------------------
  // 6. IRON-PROW ENFORCER (Elite · Ash · Prologue IV & V)
  // -----------------------------------------------------------------
  {
    slug: 'iron_prow_enforcer',
    name: 'Iron-Prow Enforcer',
    tier: 'Elite',
    element: 'Ash',
    stages: 'Prologue IV & V',
    badgeColor: '#FB923C',
    palette: {
      k: '#0B0E14',
      h: '#94A3B8', // steel hi
      m: '#5C6773', // iron plate mid
      d: '#363E47', // iron shadow
      a: '#992A2A', // ash-crimson trim
      A: '#541818', // crimson shadow
      f: '#F97316', // ember visor / furnace core
      F: '#FEF08A', // white-hot ember center
      r: '#C2410C', // deep glowing slag
      w: '#5A3A29', // axe haft
      W: '#82553C', // haft hi
    },
    grid: [
      '..hhh........hh.........',
      '.hmmmh......hmmh........',
      'hmfrFmh...hhmmmmhh......',
      'hmmmmdh..hmmmmmmmmd.....',
      'hmrFFdh..hmmkkkkmmmd....',
      '.hmmdh...hmkfFfFkmmh....',
      '..wW.....hmkrrrkkmmd....',
      '..wW..hh..dmmmmmmmd..hh.',
      '..wW.hAAhhdmmmmmmmdhAAh.',
      '..wW.aAhhmmmmffmmmhhAha.',
      '..wW.AAhmmmrFFrmmmhhAA..',
      '..wW..hhmmmrffrmmmhhd...',
      '..wW..dmmmhhhhhhmmmd....',
      '..wW..dmmkAAbbAAkmmd....',
      '..wW...dmmkAAAAkmmd.....',
      '..wW...dmmdk..kdmmd.....',
      '..wW...dmmd....dmmd.....',
      '..wW...hmmd....hmmd.....',
      '..wW..hmmmh....hmmmh....',
      '..wW..dmmmd....dmmmd....',
      '..wW..ddddd....ddddd....',
    ].map((r) => r.replace(/b/g, 'f')),
  },

  // -----------------------------------------------------------------
  // 7. GUTTER-MIRE CAPTAIN (Mini-Boss · Blight · Prologue I, III, IV, V)
  // -----------------------------------------------------------------
  {
    slug: 'gutter_mire_captain',
    name: 'Gutter-Mire Captain',
    tier: 'Mini-Boss',
    element: 'Blight',
    stages: 'Prologue I, III, IV & V',
    badgeColor: '#F59E0B',
    palette: {
      k: '#0B0E14',
      t: '#4A5D5E', // weathered captain hat hi
      T: '#2C3A3B', // hat mid
      p: '#C8D4B0', // barnacle / bone spike
      g: '#639467', // mire hide hi
      m: '#406647', // mire hide mid
      d: '#243B29', // mire hide shadow
      e: '#FBBF24', // fierce amber eyes
      E: '#FEF08A', // eye glint
      r: '#B53D35', // torn crimson captain coat
      R: '#70221E', // coat shadow
      i: '#E2E8F0', // cleaver blade hi
      I: '#7A8999', // cleaver mid
      o: '#854D27', // wood / leather
      O: '#4F2D15', // dark leather
      b: '#FBBF24', // brass buckle
    },
    grid: [
      '.........ttTTTTTTTtt........',
      '........tTTTppTTTTTTt.......',
      '.......tTTTTpTTTTTTTTt......',
      '......tTTTTTTTTTTTTTTTt.....',
      '.......p.ggmmmmmmmmgg.p.....',
      '......ppggmkkmmmkkmmggpp....',
      '......pgmmkEekmkEekmmmgg....',
      '.....pggmmmgmmmmmmgmmmggp...',
      '....gggmmmdmppppppmdmmmggg..',
      '...ggmmmmmdmmdOOdmdmmmmmggg.',
      '..ggmmmggmmmrrRRrrmmmggmmgg.',
      '..gmmdkmmmmrrRbbRrmmmmkmddg.',
      '..gmm.kmmmmrRRRRRrmmmmk.mmg.',
      '..dmm..mmmmdmmmmmdmmmm..mmd.',
      '...OO..dmmddmRRRmddmmd..ii..',
      '..oOO..dmd.dmOOmd.dmmd.iiIi.',
      '..OO...dmd.dmd.dmd.dmd.iIIi.',
      '.......ggm.dmd.dmd.mgg.iogi.',
      '......gmmg.ggm.mgg.gmmg.io..',
      '......dmmddmmg.gmmddmmd..O..',
      '......ddddOddd.dddOdddd.....',
      '..........OOOO.OOOO.........',
    ],
  },

  // -----------------------------------------------------------------
  // 8. RAZORFIN RAIDER (Mini-Boss · Blight · Prologue II)
  // -----------------------------------------------------------------
  {
    slug: 'razorfin_raider',
    name: 'Razorfin Raider',
    tier: 'Mini-Boss',
    element: 'Blight',
    stages: 'Prologue II',
    badgeColor: '#2DD4BF',
    palette: {
      k: '#0B0E14',
      h: '#5EEAD4', // fin/scale highlight
      t: '#1E8A8A', // shark skin hi
      m: '#145C66', // shark skin mid
      d: '#0E3945', // shark skin shadow
      c: '#DCF0EA', // pale belly scales
      C: '#9BC2B9', // belly shadow
      w: '#F8FAFC', // teeth / bone harpoon tip
      W: '#CBD5E1', // bone shadow
      e: '#FACC15', // predator eye
      r: '#E11D48', // crimson sash / headband
      R: '#881337', // sash shadow
      o: '#854D27', // harpoon shaft
      O: '#542F16', // shaft dark
      b: '#FBBF24', // gold buckle
    },
    grid: [
      '..w..........hh.............',
      '.ww.........httm............',
      'wWWw.......htttmm...........',
      '.wWW.....htttttmmmd.........',
      '..WW....htttttttmmmd........',
      '...oO..httttmkkmmmmmh.......',
      '...oO..tttmekmkmwWmmh.......',
      '...oO..tttmmkwkwkwmmh.......',
      '...oO..dttmCccwwccCdh.......',
      '...oO...drrRRRrrRRRdh.......',
      '...oO..ttmRRbRRRRRmtth......',
      '...oO.ttmmmdccccccdmmtt.....',
      '...oO.tmm..dCcCCcCd..mmt....',
      '..ooOotm...dccccccd...mt....',
      '...oO.dm...dCmmmmCd...md....',
      '...oO......dmmd.dmd...d.....',
      '...oO......dmmd.dmd.........',
      '...oO.....ttmmd.dmmt........',
      '...oO.....tmmdd.ddmt........',
      '...oO.....dmdmd.dmdm........',
      '...oO....tmmmd...dmmt.......',
      '...oO....ddddd...ddddd......',
    ],
  },

  // -----------------------------------------------------------------
  // 9. THE SIEGEBREAKER (Final Boss · Ash · Prologue V, Stage 17)
  // Chunky wide horned obsidian-violet juggernaut (echoes ref #7)
  // with icy azure dreadnought flames & massive siege cleaver!
  // -----------------------------------------------------------------
  {
    slug: 'the_siegebreaker',
    name: 'The Siegebreaker',
    tier: 'Final Boss',
    element: 'Ash',
    stages: 'Prologue V (Stg 17)',
    badgeColor: '#38BDF8',
    palette: {
      k: '#0B0E14',
      l: '#9E82C9', // armor top highlight
      p: '#6B4E99', // armor light mid
      m: '#46316E', // armor mid
      d: '#2B1D47', // armor shadow
      v: '#1B112E', // deep crevice
      h: '#A855F7', // horn tip sheen
      H: '#6D28D9', // horn body
      a: '#E0F2FE', // white-blue flame core
      c: '#38BDF8', // bright azure flame
      C: '#0284C7', // deep azure flame
      e: '#FBBF24', // fierce amber eyes
      E: '#FEF08A', // eye core
      i: '#E2E8F0', // cleaver blade hi
      I: '#64748B', // cleaver steel mid
      w: '#5A3A29', // heavy haft
    },
    grid: [
      '.......c..............c..........',
      '......caC..Hh....hH..Cac.........',
      '.....caCc..hH....Hh..cCac........',
      '......cC...HH.ll.HH...Cc.........',
      '....c..c...HpllllpH...c..c.......',
      '...caC.p...dpmllmpd...p.Cac......',
      '...cCcplp.dppmmmmppd.plpcCc......',
      '..cC.plmpdpppmmmmpppdplmp.Cc..c..',
      '..c.pllmpdpmmkkkkmmmdpllmp.c.caC.',
      '.cc.pmmmdpmmkEekEekmdpmmmd.c.cCc.',
      '.c..dmmmdpmmkeekeeekdpmmmd..iiI..',
      '....pmmmddpmmmmmmmmmdpmmmp.iiiIi.',
      '...plmmppddppplllpppddplmp.iCIai.',
      '...pmmdkddppmmddmmppddkdmmpiaCii.',
      '..pmmdk.vddmmdvvdmmdvv.kdmmiCIi..',
      '..pmmp..vvddmmdvmmdvvv..pmmpiiI..',
      '..dmm...vdddmmppmmdddv...mmmww...',
      '..pmlp...dddppppppddd...plmmww...',
      '..pmmd...ppmdvppvdmpd...dmmpww...',
      '..dmd....plmdvvvvdmld....dmd.w...',
      '..dm.....plmd.vv.dmld.....md.w...',
      '.........pmmd....dmmp........w...',
      '........plmmd....dmlmp.......w...',
      '........plmd......dmlp.......w...',
      '.......plmmd......dmlmp......w...',
      '.......pmmmv......vmmmp......w...',
      '......ppmmmv......vmmmpp.........',
      '......plllmv......vmlllp.........',
      '......dddddd......dddddd.........',
    ],
  },
];

// =====================================================================
// Generate individual SVGs, 1x PNGs, 8x PNGs
// =====================================================================
const built = [];
for (const sprite of PROLOGUE_SPRITES) {
  const parsed = parseAndOutline(sprite);
  const svg = renderSpriteSVG(sprite, parsed);
  fs.writeFileSync(path.join(SVG_DIR, `${sprite.slug}.svg`), svg, 'utf8');

  const png1 = renderSpriteRGBA(parsed, 1);
  fs.writeFileSync(
    path.join(PNG1_DIR, `${sprite.slug}.png`),
    encodePNG(png1.width, png1.height, png1.rgba)
  );

  const png8 = renderSpriteRGBA(parsed, 8);
  fs.writeFileSync(
    path.join(PNG8_DIR, `${sprite.slug}.png`),
    encodePNG(png8.width, png8.height, png8.rgba)
  );

  built.push({ sprite, parsed });
}

// =====================================================================
// Generate Combined High-Readability Sprite Preview Sheet PNG
// Shows all 9 sprites on dark in-game battle cards at BOTH zoomed 5x
// AND true compact battle scale (2x), with crisp labels.
// =====================================================================
const SHEET_W = 1140;
const SHEET_H = 820;
const sheet = Buffer.alloc(SHEET_W * SHEET_H * 4, 0);

// Rich dark slate backdrop matching Pixel Realms battle UI (#131720)
drawRect(sheet, SHEET_W, SHEET_H, 0, 0, SHEET_W, SHEET_H, '#111622');
// Subtle pixel grid lines
for (let y = 0; y < SHEET_H; y += 24) {
  drawRect(sheet, SHEET_W, SHEET_H, 0, y, SHEET_W, 1, '#182032');
}
for (let x = 0; x < SHEET_W; x += 24) {
  drawRect(sheet, SHEET_W, SHEET_H, x, 0, 1, SHEET_H, '#182032');
}

// Header banner
drawRect(sheet, SHEET_W, SHEET_H, 24, 20, SHEET_W - 48, 62, '#1A2233');
drawRect(sheet, SHEET_W, SHEET_H, 24, 20, SHEET_W - 48, 3, '#38BDF8');
drawRect(sheet, SHEET_W, SHEET_H, 24, 79, SHEET_W - 48, 3, '#0B0E14');
drawText(sheet, SHEET_W, SHEET_H, 'PROLOGUE ENEMY SPRITES - EXACT PIXEL PREVIEW', 46, 36, 3, '#F8FAFC');
drawText(sheet, SHEET_W, SHEET_H, '9 UNIQUE ENEMIES  /  VALENPORT I-V  /  1PX #0B0E14 OUTLINE  /  NOT WIRED INTO GAME YET', 46, 61, 2, '#94A3B8');

// 3x3 card grid
const COLS = 3;
const CARD_W = 352;
const CARD_H = 222;
const GAP_X = 18;
const GAP_Y = 18;
const START_X = 24;
const START_Y = 104;

built.forEach(({ sprite, parsed }, idx) => {
  const col = idx % COLS;
  const row = Math.floor(idx / COLS);
  const cx = START_X + col * (CARD_W + GAP_X);
  const cy = START_Y + row * (CARD_H + GAP_Y);

  // Card frame
  drawRect(sheet, SHEET_W, SHEET_H, cx, cy, CARD_W, CARD_H, '#182030');
  drawRect(sheet, SHEET_W, SHEET_H, cx, cy, CARD_W, 2, sprite.badgeColor);
  drawRect(sheet, SHEET_W, SHEET_H, cx, cy + CARD_H - 2, CARD_W, 2, '#0B0E14');
  drawRect(sheet, SHEET_W, SHEET_H, cx, cy, 2, CARD_H, '#27344A');
  drawRect(sheet, SHEET_W, SHEET_H, cx + CARD_W - 2, cy, 2, CARD_H, '#0B0E14');

  // Battle-ground mini floor strip inside sprite box
  const boxX = cx + 14;
  const boxY = cy + 14;
  const boxW = 200;
  const boxH = 148;
  drawRect(sheet, SHEET_W, SHEET_H, boxX, boxY, boxW, boxH, '#0E131D');
  drawRect(sheet, SHEET_W, SHEET_H, boxX, boxY + boxH - 26, boxW, 26, '#1E2738');
  drawRect(sheet, SHEET_W, SHEET_H, boxX, boxY + boxH - 26, boxW, 2, '#2B3A52');

  // Shadow ellipse under big sprite
  const zoom = Math.max(1, Math.min(5, Math.floor((boxH - 22) / parsed.height)));
  const sw = parsed.width * zoom;
  const sh = parsed.height * zoom;
  const sx = boxX + Math.floor((boxW - sw) / 2);
  const sy = boxY + boxH - 14 - sh;
  drawRect(sheet, SHEET_W, SHEET_H, sx + 10, boxY + boxH - 16, sw - 20, 8, '#090C12');
  for (let py = 0; py < parsed.height; py++) {
    for (let px = 0; px < parsed.width; px++) {
      const hex = parsed.grid[py][px];
      if (!hex) continue;
      drawRect(sheet, SHEET_W, SHEET_H, sx + px * zoom, sy + py * zoom, zoom, zoom, hex);
    }
  }

  // Right column: actual compact in-game 2x scale + light-bg check swatch
  const miniX = cx + 228;
  const miniY = cy + 14;
  const miniW = 110;
  const miniH = 72;
  drawRect(sheet, SHEET_W, SHEET_H, miniX, miniY, miniW, miniH, '#253147');
  drawText(sheet, SHEET_W, SHEET_H, '2X GAME', miniX + 8, miniY + 5, 1, '#CBD5E1');
  const m2Scale = parsed.height > 26 ? 1.5 : 2;
  const m2w = Math.round(parsed.width * m2Scale);
  const m2h = Math.round(parsed.height * m2Scale);
  const m2x = miniX + Math.floor((miniW - m2w) / 2);
  const m2y = miniY + 13 + Math.floor((miniH - 15 - m2h) / 2);
  const drawMini = (ox, oy) => {
    const s = parsed.height > 26 ? 1 : 2;
    const dw = parsed.width * s;
    const dh = parsed.height * s;
    const dx = miniX + Math.floor((miniW - dw) / 2);
    const dy = oy + 14 + Math.floor((miniH - 16 - dh) / 2);
    for (let py = 0; py < parsed.height; py++) {
      for (let px = 0; px < parsed.width; px++) {
        const hex = parsed.grid[py][px];
        if (!hex) continue;
        drawRect(sheet, SHEET_W, SHEET_H, dx + px * s, dy + py * s, s, s, hex);
      }
    }
  };
  void m2x;
  void m2y;
  drawMini(miniX, miniY);

  // Light-background silhouette check box below 2x box
  const ltY = miniY + miniH + 6;
  const ltH = 70;
  drawRect(sheet, SHEET_W, SHEET_H, miniX, ltY, miniW, ltH, '#EDE9DD');
  drawText(sheet, SHEET_W, SHEET_H, parsed.height > 26 ? 'LIGHT 1X' : 'LIGHT BG', miniX + 8, ltY + 5, 1, '#334155');
  drawMini(miniX, ltY);

  // Card footer text
  drawText(sheet, SHEET_W, SHEET_H, sprite.name, cx + 14, cy + 172, 2, '#F8FAFC');
  drawText(
    sheet,
    SHEET_W,
    SHEET_H,
    `${sprite.tier} / ${sprite.element} / ${parsed.width}X${parsed.height}PX`,
    cx + 14,
    cy + 190,
    1,
    sprite.badgeColor
  );
  drawText(sheet, SHEET_W, SHEET_H, sprite.stages, cx + 14, cy + 203, 1, '#94A3B8');
});

fs.writeFileSync(
  path.join(OUT_DIR, 'prologue_sprites_sheet.png'),
  encodePNG(SHEET_W, SHEET_H, sheet)
);

// =====================================================================
// Standalone HTML Interactive Viewer (NOT part of game code!)
// =====================================================================
const htmlCards = built
  .map(
    ({ sprite, parsed }) => `
    <div class="card" style="border-top-color:${sprite.badgeColor}">
      <div class="stage">
        <img class="sprite" src="png_8x/${sprite.slug}.png" alt="${sprite.name}" />
      </div>
      <div class="meta">
        <div class="title">${sprite.name}</div>
        <div class="sub" style="color:${sprite.badgeColor}">${sprite.tier} · ${sprite.element} · ${parsed.width}×${parsed.height}px</div>
        <div class="stages">${sprite.stages}</div>
        <div class="links">
          <a href="svg/${sprite.slug}.svg" target="_blank">SVG</a>
          <a href="png_1x/${sprite.slug}.png" target="_blank">PNG 1×</a>
          <a href="png_8x/${sprite.slug}.png" target="_blank">PNG 8×</a>
        </div>
      </div>
    </div>`
  )
  .join('\n');

const viewerHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Pixel Realms — Prologue Enemy Sprite Preview</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 24px; background: #0f141e; color: #f1f5f9; font-family: system-ui, sans-serif; }
    header { max-width: 1120px; margin: 0 auto 20px; padding: 16px 20px; background: #182030; border-top: 3px solid #38bdf8; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
    h1 { margin: 0; font-size: 20px; }
    p { margin: 4px 0 0; font-size: 13px; color: #94a3b8; }
    .controls { display: flex; gap: 8px; }
    button { background: #26334a; color: #e2e8f0; border: 1px solid #3b4f70; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; }
    button.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
    .grid { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .card { background: #182030; border-top: 3px solid #64748b; border-radius: 6px; overflow: hidden; }
    .stage { height: 220px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 18px; background: linear-gradient(#0d121c 0 78%, #1e2738 78% 100%); transition: background 0.15s; }
    body.bg-light .stage { background: linear-gradient(#f4f1e6 0 78%, #d7d0bc 78% 100%); }
    body.bg-grass .stage { background: linear-gradient(#74a85d 0 78%, #527e42 78% 100%); }
    .sprite { image-rendering: pixelated; height: 150px; width: auto; filter: drop-shadow(0 6px 0 rgba(0,0,0,0.4)); }
    body.scale-game .sprite { height: 64px; }
    body.scale-1x .sprite { height: auto; transform: scale(1); }
    .meta { padding: 12px 14px; }
    .title { font-weight: 700; font-size: 15px; }
    .sub { font-size: 12px; margin-top: 2px; font-weight: 600; }
    .stages { font-size: 11px; color: #94a3b8; margin-top: 2px; }
    .links { margin-top: 8px; display: flex; gap: 8px; }
    .links a { font-size: 11px; color: #7dd3fc; text-decoration: none; border: 1px solid #2b4566; padding: 2px 7px; border-radius: 3px; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Prologue Enemy Sprites — Exact Pixel Preview</h1>
      <p>Standalone preview files only · Zero game code modified</p>
    </div>
    <div class="controls">
      <button class="active" onclick="setBg('', this)">Dark Arena</button>
      <button onclick="setBg('bg-grass', this)">Grass</button>
      <button onclick="setBg('bg-light', this)">Light BG</button>
      <button class="active" onclick="setScale('', this)">Zoom</button>
      <button onclick="setScale('scale-game', this)">In-Game</button>
    </div>
  </header>
  <main class="grid">${htmlCards}</main>
  <script>
    function setBg(cls, btn) {
      document.body.classList.remove('bg-grass','bg-light');
      if (cls) document.body.classList.add(cls);
      btn.parentElement.querySelectorAll('button').forEach((b,i)=>{ if(i<3) b.classList.remove('active'); });
      btn.classList.add('active');
    }
    function setScale(cls, btn) {
      document.body.classList.remove('scale-game');
      if (cls) document.body.classList.add(cls);
      btn.parentElement.querySelectorAll('button').forEach((b,i)=>{ if(i>=3) b.classList.remove('active'); });
      btn.classList.add('active');
    }
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), viewerHtml, 'utf8');

console.log(`Generated ${built.length} Prologue enemy sprites into ${OUT_DIR}`);
