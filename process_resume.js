const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Intro Section
html = html.replace('I Don’t Just Write Code ', 'First-Year CSE Student ');
html = html.replace('—I Build Experiences for the Future.', 'Passionate About Building AI Software.');
html = html.replace('Specializing in creating visually captivating designs that leave a lasting impression by transforming your ideas into stunning visuals. Crafting unique and immersive brand narratives that captivate audiences across digital platforms.', 'Enthusiastic Computer Science Engineering student at Sri Ramakrishna Institute of Technology. Hands-on experience in independent software development, version control workflows, and AI integration.');

// 2. Services -> Resume Sections
html = html.replace('>Strategy<', '>Education<');
html = html.replace('Positioning, audience research, brand architecture, naming. Before a single pixel, we define exactly why your brand deserves attention.', 'B.E. Computer Science and Engineering at Sri Ramakrishna Institute of Technology (Class of 2029). Coursework in C++, Python, and Mathematics.');

html = html.replace('>Identity<', '>Core Skills<');
html = html.replace('Logo systems, typography, color, guidelines. We design identities built to flex across every screen and surface without losing their soul.', 'Proficient in C, C++, Python, HTML, CSS. Experienced with Git, Android Studio, Google AI Studio, and advanced Prompt Engineering.');

html = html.replace('>Design<', '>Key Projects<');
html = html.replace('Websites, landing pages, e-commerce, product UI. We build digital experiences that load fast, feel effortless, and move visitors.', 'Built CropDoc AI for diagnosing crop diseases and a Python Habit Tracker App for dynamic productivity monitoring.');

html = html.replace('>Motion<', '>Experience<');
html = html.replace('Showreels, social content, launch films, 3D. Movement is how modern brands hold attention, so we treat every frame as brand real estate.', 'Independent Developer (2025–Present). Managing personal coding projects, designing app templates, and contributing via GitHub.');

// 3. Metrics
html = html.replace('>LOYAL CLIENTS<', '>GRADUATION YEAR<');
html = html.replace(/>0<\/div><div class="metrics-text">1<\/div><div class="metrics-text">2<\/div><div class="metrics-text">3<\/div><div class="metrics-text">4<\/div><div class="metrics-text">5<\/div><div class="metrics-text">6<\/div><div class="metrics-text">7<\/div><div class="metrics-text">8<\/div><div class="metrics-text">9<\/div>/, '>2</div>'); // First digit (2)
// Actually it's easier to just strip the metrics animation if we are changing it to specific numbers, or just leave the animation.
// For "GRADUATION YEAR" (2029):
// The HTML for metrics uses a column of 0-9 digits that slide up.
// Let's just find "LOYAL CLIENTS" and let it slide to 99, we can just change the title text.
html = html.replace('>PROJECTS COMPLETED<', '>APPS & PROJECTS<');
html = html.replace('>Years Experience<', '>YEARS CODING<');
html = html.replace('Every number tells a story. <span data-gsap-text-highlight="" class="highlight">And we’re here to help you make sense of it.</span>', 'Always learning. <span data-gsap-text-highlight="" class="highlight">Here is my journey in numbers.</span>');

// 4. Works List
// Replace the SVG text curves
html = html.replace(/Modern Modern Modern/g, 'CropDoc AI CropDoc AI CropDoc AI');
html = html.replace(/Modern/g, 'CropDoc AI');
html = html.replace(/Future Future Future/g, 'Habit Tracker Habit Tracker Habit Tracker');
html = html.replace(/Future/g, 'Habit Tracker');
html = html.replace(/Focus Focus Focus/g, 'Portfolio Portfolio Portfolio');
html = html.replace(/Focus/g, 'Portfolio');

// 5. Contact Info in Footer (if any) or header
html = html.replace('>Let&#x27;s Talk<', '>+91 9092576055<');
html = html.replace('href="/contact-01"', 'href="mailto:srsaisriram@gmail.com"');

fs.writeFileSync('index.html', html, 'utf8');
console.log("Resume injected.");
