const fs = require('fs');
const cheerio = require('cheerio');
const path = require('path');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

let errors = [];
let fixes = [];

// ── 1. Check ALL img src (local files) ───────────────────────────
$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (!src || src.startsWith('http') || src.startsWith('data:') || src.startsWith('//')) return;
    if (!fs.existsSync(path.join(__dirname, src))) {
        errors.push({ type: 'BROKEN_IMG', el, src, class: $(el).attr('class') || '' });
    }
});

// ── 2. Check all anchor hrefs (local) ────────────────────────────
$('a[href]').each((i, el) => {
    const href = $(el).attr('href') || '';
    // Skip external, mailto, tel, js
    if (!href || href.startsWith('http') || href.startsWith('mailto') ||
        href.startsWith('tel') || href.startsWith('javascript') || href === '#') return;
    // Anchor links - check if target exists
    if (href.startsWith('#')) {
        const id = href.slice(1);
        if ($(`#${id}`).length === 0) {
            errors.push({ type: 'DEAD_ANCHOR', href, text: $(el).text().trim() });
        }
        return;
    }
    // Local file links
    if (!fs.existsSync(path.join(__dirname, href))) {
        errors.push({ type: 'BROKEN_LINK', href, text: $(el).text().trim() });
    }
});

// ── 3. Check for empty alt attributes on important imgs ──────────
$('img.hero-thumb, img.hero-full-image, img.work-image, img.metrics-image-01').each((i, el) => {
    if (!$(el).attr('alt')) {
        errors.push({ type: 'MISSING_ALT', src: $(el).attr('src') });
    }
});

// ── 4. Check for Webflow video remnants ──────────────────────────
$('.w-background-video').each((i, el) => {
    errors.push({ type: 'WEBFLOW_VIDEO', class: $(el).attr('class'), i });
});

// ── 5. Check for remaining old placeholder images ────────────────
$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (src.includes('placeholder') || src.includes('undefined') || src === '') {
        errors.push({ type: 'PLACEHOLDER_IMG', src, class: $(el).attr('class') });
    }
});

// ── 6. Check nav links exist and have proper ids on sections ─────
const navHrefs = [];
$('.nav-link-block').each((i, el) => {
    const parentHref = $(el).closest('a').attr('href') || $(el).parent().attr('href') || '';
    navHrefs.push({ text: $(el).text().trim(), href: parentHref });
});
navHrefs.forEach(({ text, href }) => {
    if (href && href.startsWith('#') && href.length > 1) {
        const id = href.slice(1);
        if ($(`#${id}`).length === 0) {
            errors.push({ type: 'NAV_BROKEN', text, href });
        }
    }
});

// ── 7. Check for duplicate IDs ────────────────────────────────────
const ids = {};
$('[id]').each((i, el) => {
    const id = $(el).attr('id');
    if (ids[id]) {
        errors.push({ type: 'DUPLICATE_ID', id });
    }
    ids[id] = true;
});

// ── 8. Check title and meta description ──────────────────────────
if (!$('title').text().trim()) errors.push({ type: 'MISSING_TITLE' });
if (!$('meta[name="description"]').length) errors.push({ type: 'MISSING_META_DESC' });

// Print results
console.log('\n══════════════════════════════════════');
console.log('     DEEP AUDIT REPORT');
console.log('══════════════════════════════════════\n');

if (errors.length === 0) {
    console.log('✅ NO ERRORS FOUND - Site is clean!\n');
} else {
    errors.forEach((e, i) => {
        console.log(`[${i+1}] ❌ ${e.type}:`, JSON.stringify(e));
    });
}

console.log(`\nTotal issues: ${errors.length}`);

// Write errors to file for fixing
fs.writeFileSync('audit_errors.json', JSON.stringify(errors, null, 2));
