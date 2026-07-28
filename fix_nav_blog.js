const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Remove the blog section (Section 6)
$('section').eq(6).remove();

// Add IDs to sections for navigation
$('section').eq(0).attr('id', 'home');
$('section').eq(1).attr('id', 'saisriram');
$('section').eq(3).attr('id', 'works'); // Works marquee header
$('.footer-section').attr('id', 'contact'); // Footer for contact

// Update navigation links
$('.nav-link-block').each((i, el) => {
    const text = $(el).text().trim().toUpperCase();
    if (text === 'HOME') {
        $(el).parent('a').attr('href', '#home');
    } else if (text === 'SAISRIRAM') {
        $(el).parent('a').attr('href', '#saisriram');
    } else if (text === 'WORKS') {
        $(el).parent('a').attr('href', '#works');
    } else if (text === 'BLOG') {
        // Remove the blog nav link entirely
        $(el).parent('a').remove();
    } else if (text === 'CONTACT') {
        $(el).parent('a').attr('href', '#contact');
    }
});

// Remove any remaining blog links in the footer or elsewhere
$('a').each((i, el) => {
    const text = $(el).text().trim().toUpperCase();
    if (text === 'BLOG') {
        // Find the wrapper to keep the layout clean if possible
        const wrapper = $(el).closest('.footer-link-wrapper, .nav-link-block');
        if (wrapper.length) {
            wrapper.remove();
        } else {
            $(el).remove();
        }
    }
});

// Remove the "Contact" email link override if it interferes with scroll,
// Actually, Contact might be pointing to mailto:srsaisriram@gmail.com.
// The user asked to "make it work". So if they click Contact, scrolling to footer is good,
// or leaving it as mailto is fine. The footer has the actual mailto button "Get In Touch".
// So scrolling to #contact is better for the top nav.

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Fixed navigation links and removed the blog section.');
