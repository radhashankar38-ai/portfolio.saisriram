const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find all metrics images
$('[class*="metrics-image"]').each((i, el) => {
    console.log(`metrics-image ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});
