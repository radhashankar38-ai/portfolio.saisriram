const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// hero-thumb 1 (the old flower ball slot) -> Vogue photo
// hero-thumb 4 (the old vinyl record slot) -> keep as suit photo
$('.hero-thumb').each((i, el) => {
    if (i === 1) {
        // This was the flower ball - replace with Vogue
        $(el).find('img').attr('src', 'photo5.jpg');
        console.log('thumb 1 -> photo5.jpg (Vogue)');
    }
    if (i === 5) {
        // Repeated thumb 0 - use b&w
        $(el).attr('src', 'photo3.png');
        console.log('thumb 5 -> photo3.png (b&w)');
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Done!');
