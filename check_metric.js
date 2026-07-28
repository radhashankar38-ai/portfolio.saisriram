const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('origin.html', 'utf8');
const $ = cheerio.load(html);

// Print the first metric block
console.log("Original Metric 1:");
console.log($('.metrics-text-wrapper').eq(0).html());
