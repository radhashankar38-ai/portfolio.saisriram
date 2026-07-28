const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Remove the data-gsap-scroll-in attribute so GSAP doesn't animate it and break the layout
$('#abc').removeAttr('data-gsap-scroll-in');

// Change the text slightly to make it bulletproof
$('#abc').html(`We Don't Just Write Code <span data-gsap-text-highlight="" class="gsap-text-highlight">—We Build Solutions for the Future.</span>`);

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Fixed intro text!');
