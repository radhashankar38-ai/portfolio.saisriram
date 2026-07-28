const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

const icons = [
    { name: 'IG', url: 'https://www.instagram.com/ram_x_music/', svg: 'ig.svg' },
    { name: 'X', url: 'https://x.com/1ram007', svg: 'x.svg' },
    { name: 'FB', url: 'https://www.facebook.com/profile.php?id=61591458424554', svg: 'fb.svg' }
];

// 1. Update Hero Socials
$('.socials-hero-wrapper').empty();
icons.forEach(icon => {
    // We add transform: rotate(-90deg) because the wrapper is rotated 90deg.
    // Also we use padding so the icons aren't huge, background-color white, object-fit contain.
    // Wait, .social-icon has a background gradient already. 
    // The SVGs are black. If we use them in an <img>, we can style them.
    const link = `<a href="${icon.url}" target="_blank" class="socails-link-block w-inline-block">
        <img width="Auto" height="Auto" alt="${icon.name}" src="${icon.svg}" class="social-icon" style="transform: rotate(-90deg); padding: 8px;">
    </a>`;
    $('.socials-hero-wrapper').append(link);
});

// 2. Update Footer Socials (we need to find the footer icons)
// The footer wrapper contains three links with .footer-social-wrapper class.
let footerLinks = $('.footer-social-wrapper').toArray();
if (footerLinks.length === 3) {
    icons.forEach((icon, i) => {
        $(footerLinks[i]).attr('href', icon.url);
        $(footerLinks[i]).empty();
        $(footerLinks[i]).append(`<img width="Auto" height="Auto" alt="${icon.name}" src="${icon.svg}" class="social-icon smaller" style="padding: 4px;">`);
    });
}

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Replaced text socials with nice SVG circular icons in both hero and footer!');
