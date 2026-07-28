const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

let changed = 0;
$('a').each((i, el) => {
    const href = $(el).attr('href') || '';
    if (href.includes('facebook.com')) {
        $(el).attr('href', 'https://www.facebook.com/profile.php?id=61591458424554');
        $(el).attr('target', '_blank'); // Ensure it opens in a new tab
        changed++;
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log(`Updated ${changed} Facebook links!`);
