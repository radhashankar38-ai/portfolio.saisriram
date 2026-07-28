const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// We have 5 unique photos
const photos = ['photo6.png', 'photo3.png', 'photo4.png', 'photo2.png', 'photo5.jpg'];

function fixImages(selector, dataAttr) {
    let elements = $(selector).toArray();
    let parent = null;
    if (elements.length > 0) {
        // Assume they all share a common parent container
        parent = $(elements[0]).parent();
    }
    
    // Remove all existing elements in this category
    elements.forEach(el => {
        $(el).remove();
    });

    if (parent) {
        // Append exactly 5 clean <img> tags to the parent
        for (let i = 0; i < 5; i++) {
            const className = selector.replace('.', '');
            const attr = dataAttr ? `${dataAttr}=""` : '';
            parent.append(`<img class="${className}" src="${photos[i]}" ${attr} alt="Saisriram S" loading="eager">`);
        }
    }
}

// 1. Fix .hero-thumb
fixImages('.hero-thumb', 'data-hero-thumb');

// 2. Fix .hero-full-image
fixImages('.hero-full-image', 'data-hero-full-image');

// For cube images, we need to respect the original classes. 
// Cube images had some extra classes like rotate-45deg on some elements.
// Let's just fix the HTML in place for cube instead of replacing them all, 
// but we only want 5, wait...
// A cube has 6 faces. If we remove one, the cube might break visually.
// So let's keep 6 for the cube, just reuse one photo.
const cubePhotos = ['photo6.png', 'photo3.png', 'photo4.png', 'photo2.png', 'photo5.jpg', 'photo6.png'];

function fixCubeImages(selector) {
    const elements = $(selector).toArray();
    for(let i=0; i < elements.length; i++) {
        let el = elements[i];
        let photo = cubePhotos[i % cubePhotos.length];
        
        if ($(el).is('div')) {
            // Replace the div with an img retaining its classes
            const classes = $(el).attr('class');
            $(el).replaceWith(`<img class="${classes}" src="${photo}" alt="Saisriram S">`);
        } else {
            $(el).attr('src', photo);
        }
    }
}

fixCubeImages('.cube-core');
fixCubeImages('.cube-image');

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('✅ Replaced with 5 clean elements for hero images and fixed cube images.');
