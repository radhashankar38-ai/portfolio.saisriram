const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find any links (buttons) that say "LET'S TALK" or "Get In Touch"
$('a').each((i, el) => {
    const text = $(el).text().trim().toUpperCase();
    if (text.includes("LET'S TALK") || text.includes("GET IN TOUCH")) {
        $(el).attr('href', 'mailto:srsaisriram@gmail.com');
        // If they open a new tab by default, we can remove target="_blank"
        // as mailto links are handled by the browser's email client
        $(el).removeAttr('target'); 
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Updated "Let\'s Talk" buttons to mailto links.');
