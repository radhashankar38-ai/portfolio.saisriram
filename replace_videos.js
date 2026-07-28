const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

const photos = ['photo2.png', 'photo4.png', 'photo3.png', 'photo6.png', 'photo5.jpg', 'photo2.png'];

// Find all w-background-video divs and convert to simple image containers
// These are the ones Webflow JS keeps overriding
let idx = 0;
$('.w-background-video').each((i, el) => {
    const photo = photos[idx % photos.length];
    // Get the original classes but strip Webflow video classes
    let classes = $(el).attr('class') || '';
    classes = classes.replace('w-background-video', '').replace('w-background-video-atom', '').trim();

    // Replace the entire div with a simple div containing just an img
    const replacement = `<div class="${classes}" style="overflow:hidden;position:relative;">
      <img src="${photo}" alt="Saisriram S" style="width:100%;height:100%;object-fit:cover;display:block;">
    </div>`;
    
    $(el).replaceWith(replacement);
    console.log(`Replaced w-background-video ${i} with ${photo}`);
    idx++;
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('\nDone! All Webflow video elements converted to static images.');
