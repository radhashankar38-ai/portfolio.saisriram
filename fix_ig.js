const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

let changed = 0;
$('a').each((i, el) => {
    const href = $(el).attr('href') || '';
    if (href.includes('instagram.com')) {
        $(el).attr('href', 'https://www.instagram.com/ram_x_music/');
        $(el).attr('target', '_blank'); // Ensure it opens in a new tab
        changed++;
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log(`Updated ${changed} Instagram links!`);
