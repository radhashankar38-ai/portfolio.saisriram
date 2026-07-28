const fs = require('fs');
const cheerio = require('cheerio');

let html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

// Metric 1: GRADUATION YEAR (29)
$('.metrics-text-wrapper').eq(0).find('.numbers-wrapper').replaceWith(`
  <div class="static-number-wrapper" style="display: flex; align-items: baseline; justify-content: center; width: 100%;">
    <div class="metrics-text" style="opacity: 1 !important; visibility: visible !important; transform: none !important;">29</div>
  </div>
`);

// Metric 2: APPS BUILT (12)
$('.metrics-text-wrapper').eq(1).find('.numbers-wrapper').replaceWith(`
  <div class="static-number-wrapper" style="display: flex; align-items: baseline; justify-content: center; width: 100%;">
    <div class="metrics-text" style="opacity: 1 !important; visibility: visible !important; transform: none !important;">12</div>
  </div>
`);

// Metric 3: YEARS CODING (3)
$('.metrics-text-wrapper').eq(2).find('.numbers-wrapper').replaceWith(`
  <div class="static-number-wrapper" style="display: flex; align-items: baseline; justify-content: center; width: 100%;">
    <div class="metrics-text" style="opacity: 1 !important; visibility: visible !important; transform: none !important;">3</div>
  </div>
`);

fs.writeFileSync('index.html', $.html(), 'utf8');
console.log('Fixed all three metrics.');
