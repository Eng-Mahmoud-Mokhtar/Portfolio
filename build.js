// ========================================
// Build Script for Portfolio
// Mahmoud Mokhtar - Portfolio Builder
// ========================================

const fs = require('fs-extra');
const path = require('path');
const { minify } = require('html-minifier');
const CleanCSS = require('clean-css');
const UglifyJS = require('uglify-js');

// Clean and create dist directory
const distDir = path.join(__dirname, 'dist');
const srcDir = __dirname;

// Public address of the live site. Link previews (WhatsApp, LinkedIn, Facebook) need full URLs.
// Set it here, or per build: SITE_URL=https://example.com node build.js
const SOURCE_URL = 'https://eng-mahmoud-mokhtar.github.io/Portfolio/';
const SITE_URL = (process.env.SITE_URL || SOURCE_URL).replace(/\/?$/, '/');
const withSiteUrl = (text) => text.split(SOURCE_URL).join(SITE_URL);

console.log('🚀 Building portfolio for production...\n');

// Ensure dist directory is clean
fs.emptyDirSync(distDir);

// ========================================
// 1. Minify HTML
// ========================================
const buildHtml = (css, jsHash) => minify(
  withSiteUrl(fs.readFileSync(path.join(srcDir, 'index.html'), 'utf-8'))
    // inline the stylesheet: no render-blocking CSS request
    .replace(/<link rel="stylesheet" href="style\.css">/, () => `<style>${css}</style>`)
    // cache-bust the script
    .replace('src="script.js"', `src="script.js?v=${jsHash}"`), {
  collapseWhitespace: true,
  removeComments: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype: true,
  minifyCSS: true,
  minifyJS: true
});

// ========================================
// 2. Minify CSS
// ========================================
console.log('🎨 Minifying CSS...');
const cssContent = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf-8');
const minifiedCss = new CleanCSS({ level: 2 }).minify(cssContent);
console.log(`   ✅ style.css minified (${(minifiedCss.stats.originalSize / 1024).toFixed(1)}KB → ${(minifiedCss.stats.minifiedSize / 1024).toFixed(1)}KB)`);

// ========================================
// 3. Minify JS
// ========================================
console.log('📜 Minifying JavaScript...');
const jsContent = fs.readFileSync(path.join(srcDir, 'script.js'), 'utf-8');
const minifiedJs = UglifyJS.minify(jsContent, {
  compress: {
    drop_console: true,
    drop_debugger: true
  },
  output: {
    comments: false
  }
});

if (minifiedJs.error) {
  console.error('   ❌ Error minifying script.js:', minifiedJs.error);
  process.exit(1);
}

fs.writeFileSync(path.join(distDir, 'script.js'), minifiedJs.code);
console.log(`   ✅ script.js minified`);

const jsHash = require('crypto').createHash('md5').update(minifiedJs.code).digest('hex').slice(0, 8);
const html = buildHtml(minifiedCss.styles, jsHash);
if (html.includes('href="style.css"')) { console.error('   ❌ could not inline style.css'); process.exit(1); }
fs.writeFileSync(path.join(distDir, 'index.html'), html);
console.log(`   ✅ index.html minified (CSS inlined, script.js?v=${jsHash})`);

// ========================================
// 4. Copy optimized assets (run `npm run images` first)
// ========================================
console.log('🖼️ Copying assets...');
const assetsDir = path.join(srcDir, 'assets');

if (fs.existsSync(assetsDir)) {
  fs.copySync(assetsDir, path.join(distDir, 'assets'));
  console.log('   ✅ assets copied');
} else {
  console.error('   ❌ assets/ not found. Run: npm run images');
  process.exit(1);
}

// 5. SEO files
for (const f of ['robots.txt', 'sitemap.xml']) {
  if (fs.existsSync(path.join(srcDir, f))) fs.writeFileSync(path.join(distDir, f), withSiteUrl(fs.readFileSync(path.join(srcDir, f), 'utf-8')));
}
console.log(`🔎 robots.txt & sitemap.xml copied (site: ${SITE_URL})`);

// ========================================
// Build Summary
// ========================================
console.log('\n═══════════════════════════════════');
console.log('   ✅ Build Complete!');
console.log('═══════════════════════════════════');
console.log(`   📁 Output: ${distDir}`);

// Calculate size
const getDirSize = (dir) => {
  let total = 0;
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      total += getDirSize(fullPath);
    } else {
      total += fs.statSync(fullPath).size;
    }
  }
  return total;
};

const totalSize = getDirSize(distDir);
console.log(`   📦 Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`   🚀 Run: npx serve dist -l 5500\n`);
