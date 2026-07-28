const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find any links (buttons) that say "LET'S TALK" or "Get In Touch"
$('a').each((i, el) => {
    const text = $(el).text().trim().toUpperCase();
    if (text.includes("LET'S TALK") || text.includes("GET IN TOUCH")) {
        // Change from mailto to direct Gmail web compose link
        $(el).attr('href', 'https://mail.google.com/mail/?view=cm&fs=1&to=srsaisriram@gmail.com');
        $(el).attr('target', '_blank'); // Open in a new tab
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Updated "Let\'s Talk" buttons to open Gmail web interface.');
