const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// The logos are usually wrapped in a section or div.
// Let's find the container of these logos.
// We can use a regex to remove the block containing the logos.
// E.g., <section class="section is-logos"> ... </section> or <div class="logos-wrapper"> ... </div>

// Find the section that contains "Dune", "Invert", "Penta", "Terra"
// It's probably easier to just remove the entire <section> or <div> that contains these images.
// Let's do a more robust approach: we will find the start of the section and the end of the section.
// Or we can just use cheerio if it was installed, but it isn't.

// Let's just find the index of "Dune" or "Invert" and remove the closest <section> around it.
const duneIndex = html.indexOf('Dune');
const invertIndex = html.indexOf('Invert');

if (duneIndex !== -1 || invertIndex !== -1) {
    // Find previous <section
    const searchIdx = duneIndex !== -1 ? duneIndex : invertIndex;
    const sectionStart = html.lastIndexOf('<section', searchIdx);
    const sectionEnd = html.indexOf('</section>', searchIdx) + 10;
    
    if (sectionStart !== -1 && sectionEnd !== -1 && sectionEnd > sectionStart) {
        const removed = html.substring(sectionStart, sectionEnd);
        html = html.substring(0, sectionStart) + html.substring(sectionEnd);
        fs.writeFileSync('index.html', html, 'utf8');
        console.log("Removed section containing logos.");
    } else {
        console.log("Could not find section boundaries.");
    }
} else {
    console.log("Could not find 'Dune' or 'Invert' text.");
    
    // Let's try searching for alt texts or image classes
    // Looking at the template, maybe they are SVGs?
    // Let's search for "logos-wrapper"
    const logosWrapperStart = html.lastIndexOf('<section', html.indexOf('logos-wrapper'));
    const logosWrapperEnd = html.indexOf('</section>', html.indexOf('logos-wrapper')) + 10;
    
    if (logosWrapperStart !== -1 && logosWrapperEnd !== -1 && logosWrapperEnd > logosWrapperStart) {
        html = html.substring(0, logosWrapperStart) + html.substring(logosWrapperEnd);
        fs.writeFileSync('index.html', html, 'utf8');
        console.log("Removed section via 'logos-wrapper'.");
    } else {
        console.log("Could not find 'logos-wrapper'.");
    }
}
