const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// 5 real photos
const photos = ['photo2.png', 'photo4.png', 'photo3.png', 'photo6.png', 'photo5.jpg'];

// Replace hero-thumb images (4 slots)
$('.hero-thumb').each((i, el) => {
    $(el).attr('src', photos[i % photos.length]);
    $(el).attr('alt', 'Saisriram S');
});

// Replace hero-full-image (4 slots)
$('.hero-full-image').each((i, el) => {
    $(el).attr('src', photos[i % photos.length]);
    $(el).attr('alt', 'Saisriram S');
});

// Replace cube-core images
$('.cube-core').each((i, el) => {
    $(el).attr('src', photos[i % photos.length]);
    $(el).attr('alt', 'Saisriram S');
});

// Replace cube-image images
$('.cube-image').each((i, el) => {
    $(el).attr('src', photos[i % photos.length]);
    $(el).attr('alt', 'Saisriram S');
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('All front page images updated!');
