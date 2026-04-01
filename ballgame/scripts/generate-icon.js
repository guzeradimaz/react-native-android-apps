const sharp = require('sharp');
const path = require('path');

const SIZE = 1024;
const BG_COLOR = {r: 26, g: 26, b: 46, alpha: 1}; // #1a1a2e

// Create balls as circles on a dark background
async function generateIcon() {
  // Create the base with dark background
  const svg = `
    <svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${SIZE}" height="${SIZE}" fill="#1a1a2e"/>

      <!-- Ball shadow/glow effects -->
      <defs>
        <radialGradient id="g1" cx="40%" cy="40%">
          <stop offset="0%" stop-color="#ff6b7a"/>
          <stop offset="100%" stop-color="#e94560"/>
        </radialGradient>
        <radialGradient id="g2" cx="40%" cy="40%">
          <stop offset="0%" stop-color="#ffcc5c"/>
          <stop offset="100%" stop-color="#f5a623"/>
        </radialGradient>
        <radialGradient id="g3" cx="40%" cy="40%">
          <stop offset="0%" stop-color="#6be094"/>
          <stop offset="100%" stop-color="#4caf50"/>
        </radialGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="8" stdDeviation="20" flood-color="#000" flood-opacity="0.4"/>
        </filter>
      </defs>

      <!-- Three bouncing balls -->
      <circle cx="300" cy="350" r="160" fill="url(#g1)" filter="url(#shadow)"/>
      <circle cx="700" cy="400" r="140" fill="url(#g2)" filter="url(#shadow)"/>
      <circle cx="500" cy="650" r="175" fill="url(#g3)" filter="url(#shadow)"/>

      <!-- Highlight reflections -->
      <circle cx="255" cy="305" r="45" fill="white" opacity="0.25"/>
      <circle cx="660" cy="360" r="38" fill="white" opacity="0.25"/>
      <circle cx="455" cy="605" r="48" fill="white" opacity="0.25"/>

      <!-- Small bounce trail dots -->
      <circle cx="300" cy="180" r="12" fill="#e94560" opacity="0.3"/>
      <circle cx="300" cy="220" r="8" fill="#e94560" opacity="0.2"/>
      <circle cx="700" cy="240" r="10" fill="#f5a623" opacity="0.3"/>
      <circle cx="700" cy="280" r="7" fill="#f5a623" opacity="0.2"/>
    </svg>
  `;

  const masterIcon = await sharp(Buffer.from(svg)).png().toBuffer();

  // Android mipmap sizes
  const sizes = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
  };

  const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

  for (const [folder, size] of Object.entries(sizes)) {
    const outputPath = path.join(resDir, folder);

    // Square icon
    await sharp(masterIcon)
      .resize(size, size)
      .toFile(path.join(outputPath, 'ic_launcher.png'));

    // Round icon (same image, Android handles the mask)
    await sharp(masterIcon)
      .resize(size, size)
      .toFile(path.join(outputPath, 'ic_launcher_round.png'));

    console.log(`Generated ${folder}: ${size}x${size}`);
  }

  console.log('App icons generated successfully!');
}

generateIcon().catch(console.error);
