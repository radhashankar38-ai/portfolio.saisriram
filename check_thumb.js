const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Print full hero-thumb HTML
$('.hero-thumb').each((i, el) => {
    console.log(`\n=== hero-thumb ${i} ===`);
    console.log($(el).toString().substring(0, 400));
});
