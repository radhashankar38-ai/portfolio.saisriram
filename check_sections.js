const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

$('section').each((i, el) => {
    // Print first 100 chars of section text to identify it
    console.log(`Section ${i}:`, $(el).text().replace(/\s+/g, ' ').substring(0, 100));
});
