import re
import os

html_path = 'origin.html'
out_path = 'index.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Replace CSS
html = re.sub(
    r'https://cdn\.prod\.website-files\.com/[a-zA-Z0-9/._-]+/css/origin-studio-template\.webflow\.shared\.[a-zA-Z0-9]+\.css',
    'origin.css',
    html
)

# 2. Add local style.css
html = html.replace('</head>', '  <link rel="stylesheet" href="style.css">\n</head>')

# 3. Replace Titles
html = html.replace('>Studio<', '>SAISRIRAM<')
html = html.replace('>Origin®<', '>STUDIO<')
html = html.replace('>Studio<', '>DEVELOPER<')
html = html.replace('>[ Los Angeles ]<', '>[ DEVELOPER ]<')
html = html.replace('>Available for work<', '>SAISRIRAM S<')

html = html.replace('We Don’t Just Design for the Present ', 'I Don’t Just Write Code ')
html = html.replace('—We Craft Experiences for the Future.', '—I Build Experiences for the Future.')

# 4. Replace Images and remove srcset/sizes
# We have 3 user images: saisriram1.jpg, saisriram2.avif, sairiram.avif
# Let's replace webp URLs with our images round-robin style
user_images = ['saisriram1.jpg', 'saisriram2.avif', 'sairiram.avif']

# Remove all srcset and sizes
html = re.sub(r'\ssrcset="[^"]+"', '', html)
html = re.sub(r'\ssizes="[^"]+"', '', html)

# Replace any webp or background-video with our images
img_pattern = r'https://cdn\.prod\.website-files\.com/[a-zA-Z0-9/._-]+\.(webp|png|jpg|jpeg)'

matches = list(set(re.findall(r'https://cdn\.prod\.website-files\.com/[a-zA-Z0-9/._-]+\.(?:webp|png|jpg|jpeg)', html)))

for i, m in enumerate(matches):
    # Only replace if it's not the webclip (favicon) or logo
    if 'OriginWebclip' not in m and 'Origin.svg' not in m and 'OpenGraph' not in m:
        html = html.replace(m, user_images[i % 3])

# Replace videos with images by stripping video tags and replacing with an image
html = re.sub(r'data-poster-url="[^"]+"', 'data-poster-url="saisriram1.jpg"', html)
html = re.sub(r'data-video-urls="[^"]+"', '', html)
html = re.sub(r'style="background-image:url\([^)]+\)"', 'style="background-image:url(saisriram1.jpg)"', html)
html = re.sub(r'<source src="[^"]+"[^>]*>', '', html)

# Also ensure local style.css overrides Webflow container issues
with open('style.css', 'w', encoding='utf-8') as f:
    f.write("""
/* Overrides to make sure the Saisriram images fit correctly */
.hero-thumb, .hero-full-image, .cube-image, .cube-core, .work-image, .metrics-image-01, .metrics-image-02, .metrics-image-03, .metrics-image-04, .metrics-image-05, .metrics-image-06, .metrics-image-07, .metrics-image-08 {
    object-fit: cover !important;
}
""")

with open(out_path, 'w', encoding='utf-8') as f:
    f.write(html)

print("Processed index.html successfully.")
