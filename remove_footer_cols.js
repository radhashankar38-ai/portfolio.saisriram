const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// The footer columns are div.footer-wrapper elements
// containing a div.subtitle with text "More" or "Other"
$('.footer-wrapper').each((_, el) => {
    const subtitle = $(el).find('.subtitle').first();
    const text = subtitle.text().trim();
    if (text === 'More' || text === 'Other') {
        $(el).remove();
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Done. More and Other footer columns removed.');
