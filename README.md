# KŌRI: Tokyo Street Kitchen

## Files
- index.html: page structure (header, hero, favourites, menu, story, contact, footer)
- style.css: colours, layout and responsive rules (desktop starts at 800px)
- menu-data.js: EDIT THIS for dishes, prices and contact details
- script.js: builds the cards from menu-data.js, runs the drawer and active category tab
- images/: generated hero.jpg plus 30 dish placeholders (replace the remaining placeholders with real dish photos)
- assets/favicon.svg
- IMAGE_PROMPTS.md: one image generation prompt per file

## Run locally
Open index.html in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000

## Deploy on Cloudflare Pages
In the Cloudflare dashboard open Workers & Pages, create a Pages project, choose direct upload, and upload this folder. No build command is needed. (Menu names may differ slightly.)

## Before going live
- Replace each placeholder with a real image of the same file name (4:3, about 800x600, under 150 KB)
- Confirm every diet label and the ingredients with the kitchen
- Fill in RESTAURANT in menu-data.js
- Only outside service used: Google Fonts (system fonts are the fallback)
