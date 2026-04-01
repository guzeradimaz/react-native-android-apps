const sharp = require('sharp');
const path = require('path');

const SOURCE_ICON = path.resolve('/Users/dima/Downloads/icon.png');

const sizes = {
  mdpi: 48,
  hdpi: 72,
  xhdpi: 96,
  xxhdpi: 144,
  xxxhdpi: 192,
};

async function generate() {
  const resPath = path.join(
    __dirname,
    '..',
    'android',
    'app',
    'src',
    'main',
    'res',
  );

  for (const [density, size] of Object.entries(sizes)) {
    const dir = path.join(resPath, `mipmap-${density}`);

    // Standard icon — resize to cover the full area, no padding
    await sharp(SOURCE_ICON)
      .resize(size, size, {
        fit: 'cover',
        position: 'center',
      })
      .png()
      .toFile(path.join(dir, 'ic_launcher.png'));

    // Round icon — same resize, then composite onto a circular mask
    const roundMask = Buffer.from(
      `<svg width="${size}" height="${size}">
        <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/>
      </svg>`,
    );

    await sharp(SOURCE_ICON)
      .resize(size, size, {
        fit: 'cover',
        position: 'center',
      })
      .composite([
        {
          input: roundMask,
          blend: 'dest-in',
        },
      ])
      .png()
      .toFile(path.join(dir, 'ic_launcher_round.png'));

    console.log(`Generated ${density}: ${size}x${size}`);
  }

  console.log('All icons generated from source image!');
}

generate().catch(console.error);
