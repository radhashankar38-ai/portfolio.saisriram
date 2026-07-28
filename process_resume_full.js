const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const replacements = {
  // Hero / Intro
  'Trusted by teams': 'Targeting Roles in',
  'who outgrew the ordinary.': 'Software Engineering and App Development.',

  // Testimonials -> Goals & Objectives
  'Their strategies increased our online visibility by 75% in just 3 months. Highly recommend!': 'Passionate about building AI-powered software solutions.',
  'Davis Jones': 'Target Industries',
  'Founder': 'IT, App Startups',
  
  'We were struggling with our brand identity until this agency stepped in.': 'Focused on system-level architectures and custom mobile operating systems.',
  'Maria Smith': 'Target Roles',
  'Owner': 'Software Engineer Intern',
  
  'Their team is proactive, creative, and truly understands the startup journey.': 'Adept at debugging, troubleshooting, and systematic log file analysis.',
  'Jacob Black': 'Objectives',
  'CEO': 'Junior Developer',

  // Pricing -> Education
  'Our Pricing': 'Education & Coursework',
  'Starter': 'B.E. CSE',
  '5999': '2029',
  '/Project': '/ Graduation',
  'Senior Designer': 'Sri Ramakrishna Institute',
  '2–3 Day Turnaround': 'C++ Programming',
  '2–4 Week Sprint': 'Python Programming',
  'Get started': 'View Details',
  
  'Pro': 'Key Skills',
  '7999': '100%',
  '/month': '/ Passion',
  'Unlimited requests': 'Software Debugging',
  'Average 24h Turnaround': 'Android OS Customization',
  'Private Slack Channel': 'Version Control Management',
  'Full Webflow Development': 'Technical Typewriting',
  'Pause or Cancel Anytime': 'Prompt Engineering',
  'Ongoing Project Support': 'Google AI Studio',

  // Blog / Articles -> Projects
  'Turn Outstanding Designs': 'CropDoc AI Development',
  'Maria Carter': 'Agricultural App',
  'Project': 'AI Concept',
  
  'How to Build a Solid Portfolio': 'Habit Tracker App',
  'Alex Rivera': 'Python Project',

  // FAQs -> Resume Details
  "Below you&#x27;ll find answers to the most common questions we receive about our services.": "Here are some details about my background, skills, and goals as a developer.",
  
  'What types of services do you offer?': 'What programming languages are you proficient in?',
  'We offer comprehensive web design and development services tailored to your business needs. Our expertise includes custom website design, responsive development, e-commerce solutions, and content management systems. Our team delivers solutions that combine aesthetic excellence with functional performance.': 'I am highly proficient in C, C++, and Python for core software development. I also have solid experience in front-end web development using HTML and CSS for building responsive user interfaces.',
  
  'How can I request a quote or proposal for my project?': 'What tools and environments do you use?',
  "Requesting a quote is simple and straightforward. You can reach out through our website contact form, email, or phone. We&#x27;ll schedule a consultation to discuss your project requirements, goals, and timeline, then prepare a detailed proposal outlining our recommended approach, scope, deliverables, and timeline.": 'I actively use Git and GitHub for version control and managing open-source contributions. For application development, I utilize Android Studio and integrate AI functionalities using Google AI Studio.',
  
  'How long does it typically take to complete a project?': 'What is your experience with Android OS?',
  "Project timelines vary depending on scope and complexity. A standard business website typically takes 6-8 weeks from consultation to launch, while more complex projects may require 10-16 weeks or longer. During our initial consultation, we&#x27;ll provide an accurate timeline estimate specific to your project requirements.": 'I have practical experience installing, modifying, and optimizing custom Android operating systems on mobile hardware to understand system-level architectures and improve overall device performance.',
  
  'What is the cost of your services?': 'What are your career objectives?',
  'We keep our pricing transparent and published, so you know exactly what to expect. Our Starter plan is a flat $5,999 per project — senior-designer work with a 2–3 day turnaround, delivered within a 2–4 week sprint. For brands that need ongoing design and development, our Pro plan is $7,999 per month: unlimited requests, an average 24-hour turnaround, full Webflow development, and a private Slack channel, with the freedom to pause or cancel anytime.': 'I am actively seeking a junior software, application, or web development internship. I want to apply my programming skills to solve real-world problems in a collaborative team environment, specifically targeting IT, app startups, and AI ventures.',

  // Footer
  "Let&#x27;s Build Your Brand!": "Let's Build The Future!",
  'Say hello': 'Get in touch',
  'Beautiful design has the power to captivate audiences.': 'Clean code has the power to solve real-world problems.',
  '© 2026 Origin Studio. All Rights Reserved.': '© 2026 Saisriram S. All Rights Reserved.',
  'Rick Mummery': 'Saisriram S'
};

for (const [key, value] of Object.entries(replacements)) {
  // Use regex for global replacement, escaping special chars in key
  const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  html = html.replace(new RegExp(safeKey, 'g'), value);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log("Full resume text overhaul complete.");
