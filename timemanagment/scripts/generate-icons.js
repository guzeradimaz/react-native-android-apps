#!/usr/bin/env node

/**
 * generate-icons.js
 *
 * Generates solid dark-green (#2D6A4F) PNG icons for Android mipmap directories.
 * Uses only Node.js built-in modules (Buffer, zlib, fs, path) -- no external deps.
 *
 * PNG binary format reference:
 *   Signature | IHDR | IDAT (zlib-compressed scanlines) | IEND
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// ---------------------------------------------------------------------------
// PNG helpers
// ---------------------------------------------------------------------------

/** Calculate CRC-32 (ISO 3309 / ITU-T V.42) over a buffer. */
function crc32(buf) {
  // Build table once
  if (!crc32._table) {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c;
    }
    crc32._table = table;
  }
  const table = crc32._table;
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/** Wrap chunk type + data into a full PNG chunk (length + type + data + crc). */
function pngChunk(type, data) {
  const typeBuffer = Buffer.from(type, 'ascii');
  const lengthBuffer = Buffer.alloc(4);
  lengthBuffer.writeUInt32BE(data.length, 0);

  const crcInput = Buffer.concat([typeBuffer, data]);
  const crcValue = crc32(crcInput);
  const crcBuffer = Buffer.alloc(4);
  crcBuffer.writeUInt32BE(crcValue, 0);

  return Buffer.concat([lengthBuffer, typeBuffer, data, crcBuffer]);
}

/**
 * Create a minimal RGB PNG of a given size filled with a single colour.
 *
 * @param {number} width
 * @param {number} height
 * @param {number} r  0-255
 * @param {number} g  0-255
 * @param {number} b  0-255
 * @returns {Buffer} Complete PNG file contents
 */
function createSolidPng(width, height, r, g, b) {
  // --- PNG signature ---
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // --- IHDR ---
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);   // width
  ihdrData.writeUInt32BE(height, 4);  // height
  ihdrData[8] = 8;                    // bit depth
  ihdrData[9] = 2;                    // color type: RGB
  ihdrData[10] = 0;                   // compression method
  ihdrData[11] = 0;                   // filter method
  ihdrData[12] = 0;                   // interlace method
  const ihdrChunk = pngChunk('IHDR', ihdrData);

  // --- IDAT (image data) ---
  // Each scanline: filter byte (0 = None) + width * 3 bytes (RGB)
  const rowSize = 1 + width * 3;
  const raw = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const offset = y * rowSize;
    raw[offset] = 0; // filter byte: None
    for (let x = 0; x < width; x++) {
      const px = offset + 1 + x * 3;
      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
    }
  }
  const compressed = zlib.deflateSync(raw);
  const idatChunk = pngChunk('IDAT', compressed);

  // --- IEND ---
  const iendChunk = pngChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

// ---------------------------------------------------------------------------
// Icon definitions
// ---------------------------------------------------------------------------

const BASE = path.resolve(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

const icons = [
  { size: 48,  dir: 'mipmap-mdpi' },
  { size: 72,  dir: 'mipmap-hdpi' },
  { size: 96,  dir: 'mipmap-xhdpi' },
  { size: 144, dir: 'mipmap-xxhdpi' },
  { size: 192, dir: 'mipmap-xxxhdpi' },
];

const COLOR = { r: 45, g: 106, b: 79 }; // #2D6A4F  dark green

// ---------------------------------------------------------------------------
// Generate
// ---------------------------------------------------------------------------

console.log('Generating Focus Forest launcher icons...\n');
console.log(`  Color : #2D6A4F (R=${COLOR.r} G=${COLOR.g} B=${COLOR.b})`);
console.log(`  Base  : ${BASE}\n`);

for (const { size, dir } of icons) {
  const png = createSolidPng(size, size, COLOR.r, COLOR.g, COLOR.b);

  const outDir = path.join(BASE, dir);
  fs.mkdirSync(outDir, { recursive: true });

  const squarePath = path.join(outDir, 'ic_launcher.png');
  const roundPath  = path.join(outDir, 'ic_launcher_round.png');

  fs.writeFileSync(squarePath, png);
  fs.writeFileSync(roundPath, png);

  console.log(`  [${size}x${size}]  ${path.relative(path.resolve(__dirname, '..'), squarePath)}`);
  console.log(`  [${size}x${size}]  ${path.relative(path.resolve(__dirname, '..'), roundPath)}`);
}

console.log('\nDone! Generated 10 icon files.');
