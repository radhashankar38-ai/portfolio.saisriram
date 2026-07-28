const fs = require('fs');
const cheerio = require('cheerio');
const path = require('path');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

let errors = [];
let warnings = [];

// 1. Check all local image src references
$('img').each((i, el) => {
    const src = $(el).attr('src');
    if (!src) {
        errors.push(`IMG #${i} has no src`);
        return;
    }
    // Skip external URLs
    if (src.startsWith('http') || src.startsWith('data:')) return;
    // Check if local file exists
    if (!fs.existsSync(path.join(__dirname, src))) {
        errors.push(`BROKEN IMG: src="${src}" (file not found)`);
    }
});

// 2. Check all local CSS link refs
$('link[rel="stylesheet"]').each((i, el) => {
    const href = $(el).attr('href');
    if (!href || href.startsWith('http')) return;
    if (!fs.existsSync(path.join(__dirname, href))) {
        errors.push(`BROKEN CSS: href="${href}" (file not found)`);
    }
});

// 3. Check all local script src refs
$('script[src]').each((i, el) => {
    const src = $(el).attr('src');
    if (!src || src.startsWith('http')) return;
    if (!fs.existsSync(path.join(__dirname, src))) {
        errors.push(`BROKEN SCRIPT: src="${src}" (file not found)`);
    }
});

// 4. Check nav links point to valid anchors
$('a[href^="#"]').each((i, el) => {
    const href = $(el).attr('href');
    if (href === '#') return;
    const id = href.slice(1);
    if ($(  `#${id}`).length === 0) {
        warnings.push(`NAV LINK: href="${href}" - no matching element with id="${id}"`);
    }
});

// 5. Check for any remaining old template image sources
$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (src.includes('sairiram') || src.includes('saisriram1') || src.includes('saisriram2')) {
        warnings.push(`OLD IMG still present: src="${src}" class="${$(el).attr('class')}"`);
    }
});

// 6. Check for Webflow video elements still present
const wfVideos = $('.w-background-video').length;
if (wfVideos > 0) {
    warnings.push(`${wfVideos} Webflow video containers still present (may be overridden by Webflow JS)`);
}

console.log('\n========== ERRORS ==========');
if (errors.length === 0) console.log('✅ No errors found!');
errors.forEach(e => console.log('❌ ' + e));

console.log('\n========== WARNINGS ==========');
if (warnings.length === 0) console.log('✅ No warnings!');
warnings.forEach(w => console.log('⚠️  ' + w));

console.log('\n========== SUMMARY ==========');
console.log(`Total errors: ${errors.length}`);
console.log(`Total warnings: ${warnings.length}`);
