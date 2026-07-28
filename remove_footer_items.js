const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Remove footer links: Works 02, Works 03
$('a').each((_, el) => {
    const text = $(el).text().trim();
    if (text === 'Works 02' || text === 'Works 03') {
        // Remove the parent wrapper div
        $(el).closest('.footer-link-wrapper, div').remove();
    }
});

// Remove the entire "Powered By Webflow" + "Built By" bottom bar
// Find any element containing "Powered By"
$('*').each((_, el) => {
    if ($(el).children().length === 0) {
        const text = $(el).text().trim();
        if (text === 'Powered By\u00a0' || text.includes('Powered By')) {
            $(el).closest('div, p').remove();
        }
    }
});

// Also hide via CSS as a fallback
fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Done.');
