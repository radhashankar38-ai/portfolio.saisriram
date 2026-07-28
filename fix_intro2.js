const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Change back to "I Don't Just Write Code"
$('#abc').html(`I Don't Just Write Code <span data-gsap-text-highlight="" class="gsap-text-highlight">—I Build Solutions for the Future.</span>`);

// Ensure no gsap scroll-in so we don't get overlap bugs
$('#abc').removeAttr('data-gsap-scroll-in');

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Fixed intro text - restored "I" and removed buggy animation');
