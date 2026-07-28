const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find ALL images in the metrics section (section 4)
console.log('=== ALL IMAGES IN METRICS SECTION ===');
$('section').eq(4).find('img').each((i, el) => {
    console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});

// Also look for any images with old template sources
console.log('\n=== ALL IMAGES STILL USING OLD SOURCES ===');
$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (src.includes('saisriram') || src.includes('sairiram') || src.includes('webflow') || src.includes('uploads')) {
        console.log(`img ${i}: src="${src}" class="${$(el).attr('class')}"`);
    }
});
