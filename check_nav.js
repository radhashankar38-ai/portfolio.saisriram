const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find nav links
$('.nav-link-block').each((i, el) => {
    console.log(`Nav link ${i}:`, $(el).text().trim());
});

// Find sections
$('section').each((i, el) => {
    console.log(`Section ${i} class:`, $(el).attr('class'), 'id:', $(el).attr('id'));
});

// Find footer links
$('.footer-link').each((i, el) => {
    console.log(`Footer link ${i}:`, $(el).text().trim());
});
