const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Correct photos - skip photo1.png (that was the "before" screenshot)
// photo2 = orange halo, photo3 = b&w, photo4 = suit+sunglasses
// photo5 = vogue, photo6 = orange/teal bg
const photos = ['photo2.png', 'photo3.png', 'photo4.png', 'photo5.jpg', 'photo6.png'];

// Assign to 8 slots cycling through 5 real photos
const slots = [
    '.metrics-image-01',
    '.metrics-image-02',
    '.metrics-image-03',
    '.metrics-image-04',
    '.metrics-image-05',
    '.metrics-image-06',
    '.metrics-image-07',
    '.metrics-image-08',
];

slots.forEach((cls, i) => {
    const photo = photos[i % photos.length];
    $(cls).attr('src', photo);
    $(cls).attr('alt', 'Saisriram S photo');
    $(cls).removeAttr('loading'); // ensure eager loading
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Fixed! All 5 real photos applied to the strip.');
