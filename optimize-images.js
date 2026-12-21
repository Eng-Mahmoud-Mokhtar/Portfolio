// ========================================
// Image optimizer: converts source images in /images
// into small WebP/PNG files in /assets/img.
// Run: npm run images
// ========================================

const sharp = require('sharp');
const fs = require('fs-extra');
const path = require('path');

const SRC = path.join(__dirname, 'images');
const OUT = path.join(__dirname, 'assets', 'img');

// source file -> output slug
const projects = {
  'iPhone 13 Pro.png': 'oemdoc',
  'hulk-fitness-dashboard.png': 'hulk-fitness',
  '47c61803-4128-42a1-a509-ffb81ce65a37-removebg-preview.png': 'manarah',
  'Frame 1000004482.png': 'skin-scan-tech',
  'Frame 1000004480.png': 'lumpy-skin',
  'Frame 36.png': 'cashier',
  'Frame 1000004478.png': 'kayan-manager',
  'Frame 35 (1).png': 'bk-real-estate',
  'Frame 1000004479.png': 'yiaco',
  'Frame 1000004495 1.png': 'tamanena',
  '4d1cf468-d627-401b-8dce-558d47d90027-removebg-preview.png': 'tawq-alnajah',
  'my-tasks-mockup.png': 'my-tasks',
  'shakalista-website.png': 'shakalista',
};

const PROFILE = 'WhatsApp-Image-2025-10-23.jpeg';
const CV = 'Mahmoud_Mokhtar_Flutter_Backend_Developer_CV.pdf';

const kb = (p) => (fs.statSync(p).size / 1024).toFixed(0) + 'KB';

(async () => {
  await fs.emptyDir(OUT);

  // Project screenshots: max 960px wide, WebP
  for (const [file, slug] of Object.entries(projects)) {
    const out = path.join(OUT, `${slug}.webp`);
    await sharp(path.join(SRC, file))
      .resize({ width: 960, height: 960, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78, alphaQuality: 85, effort: 6 })
      .toFile(out);
    console.log(`  ${slug}.webp  ${kb(out)}`);
  }

  // Profile photo: square crop focused on the face
  const profile = sharp(path.join(SRC, PROFILE)).resize(480, 480, { fit: 'cover', position: 'top' });
  await profile.clone().webp({ quality: 82 }).toFile(path.join(OUT, 'profile.webp'));
  await profile.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, 'profile.jpg'));
  console.log(`  profile.webp  ${kb(path.join(OUT, 'profile.webp'))}`);

  // Portrait (4:5) for the hero frame
  // Tighter crop on the subject, 2x resolution, gentle colour/clarity polish
  await sharp(path.join(SRC, PROFILE))
    .extract({ left: 70, top: 0, width: 768, height: 960 })
    .resize(800, 1000, { kernel: 'lanczos3' })
    .modulate({ brightness: 1.03, saturation: 1.08 })
    .linear(1.05, -6)
    .sharpen({ sigma: 0.7, m1: 0.6, m2: 1.2 })
    .webp({ quality: 88, smartSubsample: true })
    .toFile(path.join(OUT, 'portrait.webp'));
  console.log(`  portrait.webp  ${kb(path.join(OUT, 'portrait.webp'))}`);

  // Smaller portrait for phones (shown at ~220px wide)
  await sharp(path.join(OUT, 'portrait.webp'))
    .resize(480, 600)
    .webp({ quality: 84 })
    .toFile(path.join(OUT, 'portrait-480.webp'));
  console.log(`  portrait-480.webp  ${kb(path.join(OUT, 'portrait-480.webp'))}`);

  // Link preview photo (WhatsApp, LinkedIn, Facebook): square JPEG of the portrait
  await sharp(path.join(OUT, 'portrait.webp'))
    .resize(800, 800, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT, 'og-photo.jpg'));
  console.log(`  og-photo.jpg  ${kb(path.join(OUT, 'og-photo.jpg'))}`);

  // Link preview image (WhatsApp, LinkedIn, Facebook, X): 1200x630 JPEG
  // Portrait on the left, name and role on the right
  const ogPhoto = await sharp(path.join(OUT, 'portrait.webp'))
    .resize(456, 570)
    .composite([{ input: Buffer.from('<svg width="456" height="570"><rect width="456" height="570" rx="28" fill="#fff"/></svg>'), blend: 'dest-in' }])
    .png().toBuffer();
  const ogText = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="g" cx="0.2" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#C9A55B" stop-opacity=".18"/><stop offset="1" stop-color="#C9A55B" stop-opacity="0"/>
    </radialGradient></defs>
    <rect width="1200" height="630" fill="#0B0E1A"/><rect width="1200" height="630" fill="url(#g)"/>
    <rect x="28" y="28" width="472" height="574" rx="32" fill="none" stroke="#C9A55B" stroke-opacity=".55" stroke-width="2"/>
    <g font-family="Segoe UI, Arial, sans-serif">
      <text x="560" y="250" font-size="68" font-weight="700" fill="#E8E9ED">Mahmoud</text>
      <text x="560" y="330" font-size="68" font-weight="700" fill="#C9A55B">Mokhtar</text>
      <rect x="562" y="368" width="80" height="4" rx="2" fill="#C9A55B"/>
      <text x="560" y="425" font-size="34" font-weight="600" fill="#E8E9ED">Full-Stack Mobile Developer</text>
      <text x="560" y="475" font-size="26" fill="#9AA0B4">Flutter · Python · FastAPI · AI</text>
    </g>
  </svg>`);
  await sharp(ogText)
    .composite([{ input: ogPhoto, left: 36, top: 30 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT, 'og-image.jpg'));
  console.log(`  og-image.jpg  ${kb(path.join(OUT, 'og-image.jpg'))}`);

  // Robot logo (SVG source in /src) -> favicons
  const robot = path.join(__dirname, 'src', 'logo-robot.svg');
  await fs.copy(robot, path.join(OUT, 'logo-robot.svg'));
  await sharp(robot, { density: 300 }).resize(32, 32).png().toFile(path.join(OUT, 'favicon-32.png'));
  await sharp(robot, { density: 300 }).resize(48, 48).png().toFile(path.join(OUT, 'favicon-48.png'));
  await sharp(robot, { density: 600 }).resize(180, 180, { fit: 'contain', background: '#0B0E1A' })
    .flatten({ background: '#0B0E1A' }).png().toFile(path.join(OUT, 'apple-touch-icon.png'));
  console.log('  logo-robot.svg, favicon-32.png, apple-touch-icon.png');

  // CV
  await fs.copy(path.join(SRC, CV), path.join(__dirname, 'assets', 'Mahmoud-Mokhtar-CV.pdf'));
  console.log('  Mahmoud-Mokhtar-CV.pdf');

  console.log('\nDone.');
})();
