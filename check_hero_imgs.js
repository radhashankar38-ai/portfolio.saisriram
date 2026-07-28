const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Check hero section images
console.log('=== HERO SECTION ===');
$('.hero section, section.hero, .hero').first().find('img').each((i, el) => {
    console.log(`Hero img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});

// Also check cube images and thumb images
console.log('\n=== CUBE / THUMB IMAGES ===');
$('[class*="cube"], [class*="thumb"], [class*="hero-image"]').each((i, el) => {
    if ($(el).is('img')) {
        console.log(`img: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
    }
});

// Print ALL images in the first section
console.log('\n=== ALL IMGS IN FIRST SECTION ===');
$('section').first().find('img').each((i, el) => {
    console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});
