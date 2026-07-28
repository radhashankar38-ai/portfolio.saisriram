const fs = require('fs');

// Search HTML for any CDN background-image URLs  
let html = fs.readFileSync('index.html', 'utf8');
const bgMatches = [...html.matchAll(/background-image\s*:\s*url\([^)]+\)/gi)];
bgMatches.forEach(m => {
    console.log('Found bg-image:', m[0]);
    // Show context
    console.log('Context:', html.substring(m.index - 100, m.index + 150));
    console.log('---');
});

// Also check origin.css for background-image
let css = '';
try { css = fs.readFileSync('origin.css', 'utf8'); } catch(e) {}
const cssMatches = [...css.matchAll(/background-image\s*:\s*url\([^)]+\)/gi)];
cssMatches.forEach(m => {
    console.log('CSS bg-image:', m[0]);
});

// Search for webflow CDN image URLs  
const cdnMatches = [...html.matchAll(/https:\/\/[^"'\s]+\.(jpg|png|avif|webp)/gi)];
cdnMatches.forEach(m => {
    console.log('CDN img URL:', m[0]);
});
