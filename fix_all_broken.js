const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

const photos = ['photo2.png', 'photo3.png', 'photo4.png', 'photo5.jpg', 'photo6.png'];
let counters = {};

function nextPhoto(key) {
    if (!counters[key]) counters[key] = 0;
    const p = photos[counters[key] % photos.length];
    counters[key]++;
    return p;
}

const brokenSrcs = ['saisriram1.jpg', 'saisriram2.avif', 'sairiram.avif'];

$('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    if (brokenSrcs.some(b => src.includes(b))) {
        const cls = $(el).attr('class') || 'general';
        const photo = nextPhoto(cls);
        $(el).attr('src', photo);
        $(el).attr('alt', 'Saisriram S');
        console.log(`Fixed [${cls}]: ${src} -> ${photo}`);
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('\n✅ All broken images fixed!');
