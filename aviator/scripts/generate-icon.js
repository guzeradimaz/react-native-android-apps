const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const sizes = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192,
};

// Adaptive icon foreground sizes (108dp * density)
const foregroundSizes = {
  'mipmap-mdpi': 108,
  'mipmap-hdpi': 162,
  'mipmap-xhdpi': 216,
  'mipmap-xxhdpi': 324,
  'mipmap-xxxhdpi': 432,
};

const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

function planeSvg(size, addBackground) {
  const bg = addBackground
    ? `<rect width="${size}" height="${size}" fill="#0F2440"/>`
    : '';

  // For legacy: viewBox 0 0 100 100 with content in corners is fine
  // For foreground: viewBox shifted to center content in the 66% safe zone
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    ${bg}
    <!-- White curved trail -->
    <path d="M 22 82 Q 28 55, 48 42 Q 62 33, 72 28"
          fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
    <path d="M 18 85 Q 25 58, 46 44 Q 60 36, 70 31"
          fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/>
    <!-- Red airplane body (flying top-right) -->
    <g transform="translate(62, 30) rotate(35)">
      <!-- Fuselage -->
      <ellipse cx="0" cy="0" rx="14" ry="3.5" fill="#EF4444"/>
      <!-- Wings -->
      <polygon points="-2,0 5,-12 7,0" fill="#DC2626"/>
      <polygon points="-2,0 5,12 7,0" fill="#DC2626"/>
      <!-- Tail -->
      <polygon points="-13,0 -9,-6 -8,0" fill="#DC2626" opacity="0.9"/>
      <polygon points="-13,0 -9,6 -8,0" fill="#DC2626" opacity="0.9"/>
      <!-- Nose -->
      <ellipse cx="14" cy="0" rx="2.5" ry="3" fill="#EF4444"/>
      <!-- Propeller -->
      <line x1="16" y1="-4" x2="16" y2="4" stroke="#B91C1C" stroke-width="2"/>
    </g>
  </svg>`;
}

function foregroundSvg(size) {
  // Adaptive foreground: content centered in 108dp, safe zone is inner 66%
  // Shift everything toward center
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- White curved trail (centered) -->
    <path d="M 28 72 Q 33 52, 48 43 Q 58 37, 63 33"
          fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
    <path d="M 25 74 Q 31 54, 46 45 Q 56 40, 61 36"
          fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/>
    <!-- Red airplane (centered more) -->
    <g transform="translate(58, 35) rotate(35)">
      <ellipse cx="0" cy="0" rx="14" ry="3.5" fill="#EF4444"/>
      <polygon points="-2,0 5,-12 7,0" fill="#DC2626"/>
      <polygon points="-2,0 5,12 7,0" fill="#DC2626"/>
      <polygon points="-13,0 -9,-6 -8,0" fill="#DC2626" opacity="0.9"/>
      <polygon points="-13,0 -9,6 -8,0" fill="#DC2626" opacity="0.9"/>
      <ellipse cx="14" cy="0" rx="2.5" ry="3" fill="#EF4444"/>
      <line x1="16" y1="-4" x2="16" y2="4" stroke="#B91C1C" stroke-width="2"/>
    </g>
  </svg>`;
}

async function main() {
  // Generate legacy icons (full bleed, no rounded corners - Android masks them)
  for (const [folder, size] of Object.entries(sizes)) {
    const dir = path.join(resDir, folder);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, {recursive: true});

    const svg = planeSvg(size, true);
    const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), buf);
    fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), buf);
    console.log(`Generated ${folder}: ${size}x${size}`);
  }

  // Generate adaptive icon foreground (transparent bg, content centered in 108dp grid)
  for (const [folder, size] of Object.entries(foregroundSizes)) {
    const dir = path.join(resDir, folder);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, {recursive: true});

    const svg = foregroundSvg(size);
    const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

    fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), buf);
    console.log(`Generated foreground ${folder}: ${size}x${size}`);
  }

  // Create adaptive icon XML (API 26+)
  const anydpiDir = path.join(resDir, 'mipmap-anydpi-v26');
  if (!fs.existsSync(anydpiDir)) fs.mkdirSync(anydpiDir, {recursive: true});

  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;

  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher.xml'), adaptiveXml);
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher_round.xml'), adaptiveXml);
  console.log('Generated adaptive icon XML');

  // Create background color resource
  const valuesDir = path.join(resDir, 'values');
  const colorsFile = path.join(valuesDir, 'ic_launcher_background.xml');
  const colorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#0F2440</color>
</resources>
`;
  fs.writeFileSync(colorsFile, colorsXml);
  console.log('Generated background color resource');

  console.log('Done!');
}

main().catch(console.error);
