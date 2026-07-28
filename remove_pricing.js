const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find the section that contains "Education & Coursework" or "Our Pricing"
let removed = false;
$('*').each((i, el) => {
    // If the element has text "Education & Coursework", remove its closest section
    if ($(el).text().includes('Education & Coursework') || $(el).text().includes('Our Pricing')) {
        const section = $(el).closest('section');
        if (section.length) {
            section.remove();
            removed = true;
        }
    }
});

// Let's also make sure to remove any leftover $ signs just in case, but removing the section should be enough.
if (removed) {
    fs.writeFileSync('index.html', $.html(), 'utf8');
    console.log("Pricing section removed successfully.");
} else {
    console.log("Pricing section not found.");
}
