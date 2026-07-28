const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// All 5 photos
const photos = ['photo2.png', 'photo3.png', 'photo4.png', 'photo5.jpg', 'photo6.png'];

// Shuffled order - guaranteed no two same adjacent
// thumb 0: orange/teal, thumb 1: b&w, thumb 2: suit, thumb 3: halo, thumb 4: vogue, thumb 5: orange/teal
const thumbOrder = ['photo6.png', 'photo3.png', 'photo4.png', 'photo2.png', 'photo5.jpg', 'photo6.png'];
const fullOrder  = ['photo3.png', 'photo5.jpg', 'photo4.png', 'photo2.png', 'photo6.png', 'photo3.png'];
const cubeOrder  = ['photo5.jpg', 'photo6.png', 'photo3.png', 'photo4.png', 'photo2.png', 'photo5.jpg'];

$('.hero-thumb').each((i, el) => {
    const photo = thumbOrder[i] || photos[i % photos.length];
    if ($(el).is('div')) {
        $(el).find('img').attr('src', photo).attr('alt', 'Saisriram S');
    } else {
        $(el).attr('src', photo).attr('alt', 'Saisriram S');
    }
});

$('.hero-full-image').each((i, el) => {
    const photo = fullOrder[i] || photos[i % photos.length];
    $(el).attr('src', photo).attr('alt', 'Saisriram S');
});

$('.cube-core').each((i, el) => {
    const photo = cubeOrder[i] || photos[i % photos.length];
    $(el).attr('src', photo).attr('alt', 'Saisriram S');
});

$('.cube-image').each((i, el) => {
    const photo = photos[(i + 2) % photos.length]; // offset by 2
    $(el).attr('src', photo).attr('alt', 'Saisriram S');
});

// Add a cache-busting meta tag to force no-cache
if (!$('meta[http-equiv="Cache-Control"]').length) {
    $('head').prepend('<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">');
}

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('✅ Shuffled & cache-bust meta added!');
