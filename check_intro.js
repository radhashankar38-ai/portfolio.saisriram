const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('<div class="intro-block">');
console.log(html.substring(start, start + 400));
