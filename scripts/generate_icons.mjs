/**
 * PWA 图标生成器（零依赖，仅使用 Node 内置 zlib）
 * ---------------------------------------------------------------
 * 与 public/favicon.svg、public/icons/icon.svg 保持同一套视觉：
 * 深绿底 + 白色玻璃圆环 + 运河水面 + 暖橙灯光点。
 *
 * 运行：node scripts/generate_icons.mjs
 * 产物：public/icons/icon-512.png、icon-192.png、maskable-512.png、
 *       apple-touch-icon.png，以及 public/favicon-32.png
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = resolve(HERE, '..', 'public');
const ICON_DIR = resolve(PUBLIC_DIR, 'icons');

/* ------------------------------ PNG 编码 ------------------------------ */
const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(Buffer.concat([Buffer.from(type, 'ascii'), data])), 8 + data.length);
  return out;
}

function encodePng(size, rgba) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y += 1) {
    raw[y * stride] = 0; // filter: none
    rgba.copy(raw, y * stride + 1, y * size * 4, (y + 1) * size * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type: RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ------------------------------ 绘制 ------------------------------ */
const rgb = (hexStr) => [
  parseInt(hexStr.slice(1, 3), 16),
  parseInt(hexStr.slice(3, 5), 16),
  parseInt(hexStr.slice(5, 7), 16),
];

const BG_TOP = rgb('#16452c');
const BG_BOTTOM = rgb('#0b1a12');
const WATER_TOP = rgb('#5aa7bd');
const WATER_BOTTOM = rgb('#2f7c95');
const ACCENT = rgb('#e3913f');
const WHITE = [255, 255, 255];
const CLEAR = [0, 0, 0, 0];

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);

function insideRoundedSquare(u, v, r) {
  const x = Math.min(u, 1 - u);
  const y = Math.min(v, 1 - v);
  if (x >= r || y >= r) return true;
  const dx = r - x;
  const dy = r - y;
  return dx * dx + dy * dy <= r * r;
}

/** 返回 [r, g, b, a]，坐标 u/v ∈ [0,1] */
function sample(u, v, bleed) {
  if (!bleed && !insideRoundedSquare(u, v, 0.235)) return CLEAR;

  let col = mix(BG_TOP, BG_BOTTOM, clamp01(v));

  // 顶部柔光
  const glow = Math.hypot(u - 0.5, (v - 0.06) * 0.75);
  if (glow < 0.62) col = mix(col, WHITE, (1 - glow / 0.62) ** 2 * 0.18);

  const CX = 0.5;
  const CY = 0.455;
  const R = 0.262;
  const HALF_RING = 0.026;
  const innerEdge = R - HALF_RING;
  const outerEdge = R + HALF_RING;
  const d = Math.hypot(u - CX, v - CY);

  if (d <= outerEdge) {
    if (d >= innerEdge) {
      col = mix(col, WHITE, 0.92); // 玻璃护栏圆环
    } else if (v >= CY) {
      col = mix(WATER_TOP, WATER_BOTTOM, clamp01((v - CY) / innerEdge)); // 运河水面
    } else {
      col = mix(col, WHITE, 0.14); // 玻璃地板
    }
  }

  // 暖橙灯光点
  if (Math.hypot(u - 0.5, v - 0.348) <= 0.04) col = mix(col, ACCENT, 1);

  return [col[0], col[1], col[2], 255];
}

const SUPERSAMPLE = 3;

function render(size, { bleed }) {
  const hi = size * SUPERSAMPLE;
  const acc = new Float64Array(size * size * 4);

  for (let y = 0; y < hi; y += 1) {
    const v = (y + 0.5) / hi;
    const ty = (y / SUPERSAMPLE) | 0;
    for (let x = 0; x < hi; x += 1) {
      const u = (x + 0.5) / hi;
      const tx = (x / SUPERSAMPLE) | 0;
      const s = sample(u, v, bleed);
      const a = s[3] / 255;
      const o = (ty * size + tx) * 4;
      acc[o] += s[0] * a;
      acc[o + 1] += s[1] * a;
      acc[o + 2] += s[2] * a;
      acc[o + 3] += s[3];
    }
  }

  const n = SUPERSAMPLE * SUPERSAMPLE;
  const out = Buffer.alloc(size * size * 4);
  for (let i = 0; i < size * size; i += 1) {
    const a = acc[i * 4 + 3] / n;
    const o = i * 4;
    if (a <= 0) continue;
    const scale = (a / 255) * n;
    out[o] = Math.round(clamp01(acc[i * 4] / scale / 255) * 255);
    out[o + 1] = Math.round(clamp01(acc[i * 4 + 1] / scale / 255) * 255);
    out[o + 2] = Math.round(clamp01(acc[i * 4 + 2] / scale / 255) * 255);
    out[o + 3] = Math.round(a);
  }
  return encodePng(size, out);
}

/* ------------------------------ 输出 ------------------------------ */
mkdirSync(ICON_DIR, { recursive: true });

const targets = [
  { file: resolve(ICON_DIR, 'icon-512.png'), size: 512, bleed: false },
  { file: resolve(ICON_DIR, 'icon-192.png'), size: 192, bleed: false },
  { file: resolve(ICON_DIR, 'maskable-512.png'), size: 512, bleed: true },
  { file: resolve(ICON_DIR, 'apple-touch-icon.png'), size: 180, bleed: true },
  { file: resolve(PUBLIC_DIR, 'favicon-32.png'), size: 32, bleed: false },
];

for (const { file, size, bleed } of targets) {
  writeFileSync(file, render(size, { bleed }));
  console.log(`✔ ${file.replace(PUBLIC_DIR, 'public')} (${size}×${size})`);
}
