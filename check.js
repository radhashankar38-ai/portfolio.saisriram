const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

$('.metrics-text-wrapper').each((i, el) => {
    console.log(`\n--- Metric ${i + 1} ---`);
    console.log($(el).html().substring(0, 500));
});
