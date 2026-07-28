const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Find the numbers-wrapper _01 (GRADUATION YEAR counter) and replace with static "29"
$('.numbers-wrapper._01').html(`
  <div class="numbers _01" style="transform: none; display: flex; align-items: baseline;">
    <div class="metrics-text">2</div>
    <div class="metrics-text">9</div>
  </div>
`);

// Find the APPS BUILT counter (numbers-wrapper _02) - show "3" (3 apps/projects)
// and YEARS CODING (numbers-wrapper _03) - show "1" year
// Check what the other counters look like
$('.numbers-wrapper').each((i, el) => {
    const cls = $(el).attr('class');
    console.log(`Counter ${i}: class="${cls}"`);
});

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Counter updated to 29.');
