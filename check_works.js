const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Print the works section structure
console.log('=== WORKS SECTION (Section 3) ===');
$('section').eq(3).find('img').each((i, el) => {
    console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});

// Also check Section 5 (project details section)
console.log('\n=== PROJECT DETAILS SECTION (Section 5) ===');
$('section').eq(5).find('img').each((i, el) => {
    console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});

// Section 6 too
console.log('\n=== PROJECT CARDS SECTION (Section 6) ===');
$('section').eq(6).find('img').each((i, el) => {
    console.log(`img ${i}: src="${$(el).attr('src')}" class="${$(el).attr('class')}"`);
});
