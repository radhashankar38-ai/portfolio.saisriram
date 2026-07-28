const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Update footer links
$('.footer-link').each((i, el) => {
    const text = $(el).text().trim().toLowerCase();
    
    if (text === 'home') {
        $(el).attr('href', '#home');
    } else if (text === 'saisriram') {
        $(el).attr('href', '#saisriram');
    } else if (text === 'works') {
        $(el).attr('href', '#works');
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Footer links updated!');
