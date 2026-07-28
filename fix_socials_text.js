const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

const textSocials = `
<a href="https://www.instagram.com/ram_x_music/" target="_blank" class="socails-link-block w-inline-block"><p class="socials">IG</p></a>
<p class="socials">/</p>
<a href="https://x.com/1ram007" target="_blank" class="socails-link-block w-inline-block"><p class="socials">X</p></a>
<p class="socials">/</p>
<a href="https://www.facebook.com/profile.php?id=61591458424554" target="_blank" class="socails-link-block w-inline-block"><p class="socials">FB</p></a>
`;

// Rebuild hero socials
$('.socials-hero-wrapper').empty();
$('.socials-hero-wrapper').append(textSocials);

// Rebuild footer socials
$('.socials-wrapper').empty();
$('.socials-wrapper').append(textSocials); // The footer can use the same text block

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Reverted and updated all places to use text "IG / X / FB"');
