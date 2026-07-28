const fs = require('fs');
const css = fs.readFileSync('origin.css', 'utf8') + '\n' + fs.readFileSync('style.css', 'utf8');
const matches = css.match(/content:\s*['"][^'"]*['"]/g);
console.log(matches ? matches.join('\n') : 'No matches found');
