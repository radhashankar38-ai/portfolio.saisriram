const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

let fixCount = 0;

// ── FIX 1: Duplicate IDs - make each unique ──────────────────────
const seenIds = {};
$('[id]').each((i, el) => {
    const id = $(el).attr('id');
    if (seenIds[id]) {
        const newId = `${id}-${i}`;
        $(el).attr('id', newId);
        console.log(`Fixed duplicate id: "${id}" -> "${newId}"`);
        fixCount++;
    } else {
        seenIds[id] = true;
    }
});

// ── FIX 2: Ensure section IDs exist for nav links ────────────────
// Check and set section IDs if missing
const sectionMap = {
    0: 'home',
    1: 'saisriram',
    3: 'works',
    8: 'contact'
};
$('section').each((i, el) => {
    if (sectionMap[i] && !$(el).attr('id')) {
        $(el).attr('id', sectionMap[i]);
        console.log(`Set section ${i} id="${sectionMap[i]}"`);
        fixCount++;
    }
});

// ── FIX 3: Ensure all imgs have alt text ─────────────────────────
$('img').each((i, el) => {
    if (!$(el).attr('alt') || $(el).attr('alt') === 'undefined') {
        $(el).attr('alt', 'Saisriram S portfolio');
        fixCount++;
    }
});

// ── FIX 4: Fix any remaining Webflow video divs ──────────────────
$('.w-background-video').each((i, el) => {
    const photos = ['photo2.png', 'photo4.png', 'photo6.png', 'photo5.jpg'];
    const photo = photos[i % photos.length];
    const classes = ($(el).attr('class') || '')
        .replace('w-background-video', '').replace('w-background-video-atom', '').trim();
    $(el).replaceWith(`<div class="${classes}" style="overflow:hidden;position:relative;">
      <img src="${photo}" alt="Saisriram S" style="width:100%;height:100%;object-fit:cover;display:block;">
    </div>`);
    console.log(`Fixed Webflow video div ${i} -> ${photo}`);
    fixCount++;
});

// ── FIX 5: Remove any broken/undefined src images ────────────────
$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (src === 'undefined' || src === '') {
        $(el).attr('src', 'photo2.png');
        $(el).attr('alt', 'Saisriram S');
        console.log(`Fixed undefined src img -> photo2.png`);
        fixCount++;
    }
});

// ── FIX 6: Ensure title is correct ───────────────────────────────
if (!$('title').text().trim()) {
    $('title').text('Saisriram S — Portfolio');
    console.log('Fixed empty title');
    fixCount++;
}

// ── FIX 7: Add meta description if missing ───────────────────────
if (!$('meta[name="description"]').length) {
    $('head').append('<meta name="description" content="Portfolio of Saisriram S — First-year B.E. CSE student, developer, and builder of AI-powered solutions.">');
    console.log('Added meta description');
    fixCount++;
}

// ── FIX 8: Ensure LET'S TALK / Get In Touch buttons go to Gmail ──
$('a').each((i, el) => {
    const text = $(el).text().trim().toUpperCase();
    if (text.includes("LET'S TALK") || text.includes("GET IN TOUCH")) {
        const current = $(el).attr('href') || '';
        if (!current.includes('gmail') && !current.includes('mailto')) {
            $(el).attr('href', 'https://mail.google.com/mail/?view=cm&fs=1&to=srsaisriram@gmail.com');
            $(el).attr('target', '_blank');
            console.log(`Fixed CTA button href -> Gmail`);
            fixCount++;
        }
    }
});

// ── FIX 9: Ensure footer nav links point to correct sections ─────
$('.footer-link').each((i, el) => {
    const text = $(el).text().trim().toLowerCase();
    const currentHref = $(el).attr('href') || '';
    if (text === 'home' && currentHref !== '#home') {
        $(el).attr('href', '#home'); fixCount++;
    } else if (text === 'saisriram' && currentHref !== '#saisriram') {
        $(el).attr('href', '#saisriram'); fixCount++;
    } else if (text === 'works' && currentHref !== '#works') {
        $(el).attr('href', '#works'); fixCount++;
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log(`\n✅ All fixes applied! Total fixes: ${fixCount}`);
