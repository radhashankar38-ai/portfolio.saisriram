const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== HERO THUMBS ===');
$('.hero-thumb').each((i, el) => {
    if ($(el).is('div')) {
        console.log(`div ${i}: src="${$(el).find('img').attr('src')}" class="${$(el).attr('class')}" style="${$(el).attr('style')}"`);
    } else {
        console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}" style="${$(el).attr('style')}"`);
    }
});
