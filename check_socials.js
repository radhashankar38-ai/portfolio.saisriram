const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

console.log('--- socials-hero-wrapper ---');
console.log($('.socials-hero-wrapper').html());

console.log('\n--- other socials ---');
$('.social-icon').each((i, el) => {
    console.log(`icon ${i}: src="${$(el).attr('src')}" parent: ${$(el).parent().attr('href')}`);
});
