const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Fix work-image (the 3 project card images in the marquee/works section)
const workImages = ['cropdoc.jpg', 'habittracker.jpg', 'android.jpg'];
$('.work-image').each((i, el) => {
    const img = workImages[i % workImages.length];
    $(el).attr('src', img);
    $(el).attr('alt', ['CropDoc AI', 'Habit Tracker', 'Android ROM'][i % 3]);
    console.log(`work-image ${i} -> ${img}`);
});

// Fix the project detail section images
// Section 5: main project image (currently photo5.jpg Vogue - wrong), brand-02, avatar images
// The main large project image (no class="undefined" means it lost its class)
$('section').eq(5).find('img').each((i, el) => {
    const cls = $(el).attr('class') || '';
    if (cls === 'undefined' || cls === '') {
        // This is the big project showcase image
        $(el).attr('src', 'cropdoc.jpg');
        $(el).attr('alt', 'CropDoc AI project');
        console.log(`Fixed main project img -> cropdoc.jpg`);
    } else if (cls.includes('brand-02')) {
        // Small project logo/brand icons - cycle through project images
        const projectImgs = ['cropdoc.jpg', 'habittracker.jpg', 'android.jpg'];
        const idx = [...$('section').eq(5).find('.brand-02')].indexOf(el);
        $(el).attr('src', projectImgs[idx % projectImgs.length]);
        console.log(`brand-02 ${idx} -> ${projectImgs[idx % projectImgs.length]}`);
    } else if (cls.includes('avatar-reviews-image')) {
        // Small avatar images for project testimonials
        const projectImgs = ['cropdoc.jpg', 'habittracker.jpg', 'android.jpg'];
        const idx = [...$('section').eq(5).find('.avatar-reviews-image')].indexOf(el);
        $(el).attr('src', projectImgs[Math.floor(idx / 2) % projectImgs.length]);
        console.log(`avatar ${idx} -> ${projectImgs[Math.floor(idx / 2) % projectImgs.length]}`);
    } else if (cls.includes('reviews-image')) {
        $(el).attr('src', 'habittracker.jpg');
        console.log(`reviews-image -> habittracker.jpg`);
    }
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('\n✅ Works section images fixed!');
