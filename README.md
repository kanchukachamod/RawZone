# RAW ZONE – The Creative Hub

Website for **RAW ZONE**, a Sri Lankan multi-disciplinary creative studio founded by Kanchuka Chamod Amarasinghe: brand identity, photography, weddings, social media management, web development and creative gifts.

The site combines a dark "NEO NOIR" visual system (near-black, frosted glass, brand red) with online price lists and a WhatsApp enquiry flow.

## Highlights
- Rotating hero headline, 3D logo, animated spheres and a white "How it works" page
- Six brand pages (RAW GRAPHICS, RAW SHOTS, RAW MOMENTS, RAW STUDIO PRO, RAW DIGITAL, RAW MART), each with a cover header, prices, work samples and social links
- Full RAW SHOTS price lists: graduation packages and Batch Photo Day (under 50, 50–100, 100+ students, OUSL special)
- RAW MOMENTS preshoot, engagement, homecoming and wedding collections with expandable details
- One adaptive enquiry form: choose a service and the fields change (packages, enlargements, thank-you cards, album sizes, plans…), then WhatsApp opens with everything filled in
- Responsive, keyboard friendly, respects `prefers-reduced-motion`

## Project structure
```
rawzone-website/
├── index.html                  Page structure (commented section map)
├── scss/main.scss              Styles – SOURCE (edit this)
├── css/main.css                Styles – compiled output
├── js/data.js                  ALL CONTENT: prices, packages, links, images
├── js/main.js                  Behaviour: pages, forms, animation, router
├── img/                        Sample images (replace with your own photos)
├── assets/logo-light.png       Logo for the dark theme
├── tools/generate_sample_images.py   Recreates the sample images
├── build.py                    Compiles SCSS and bundles one file
├── dist/rawzone-final.html     Ready-to-upload single-file website
└── README.md
```

## Quick start
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8000      # then open http://localhost:8000
```
To upload without any folders, use the single file `dist/rawzone-final.html`.

## Editing the site
| I want to change… | Edit |
|---|---|
| Prices, packages, text lists, WhatsApp number | `js/data.js` |
| Photos (hero, covers, galleries, founder) | replace files in `img/` (same names) or change paths in `js/data.js` |
| Colours, fonts, spacing, layout | `scss/main.scss` (variables at the top) |
| Page sections and wording on the home page | `index.html` |
| Animations and behaviour | `js/main.js` |

After editing SCSS, rebuild:
```
python3 build.py                 # compiles css/main.css and writes dist/rawzone-final.html
# or, with Dart Sass:  sass scss/main.scss css/main.css
```

### Image sizes
Hero, cover and gallery images: about 1200×800 px (landscape). Founder portrait: about 800×1000 px (4:5). Use JPEG, around 60–80 KB each, for fast loading.

## Deploy
**GitHub Pages:** push the folder to a repository, then *Settings → Pages → Deploy from a branch → `main` / root*. The site is live at `https://<username>.github.io/<repository>/`.
**Any host (Netlify, Cloudflare Pages…):** upload the folder, or just `dist/rawzone-final.html`.

## Notes before going live
- Prices for **RAW GRAPHICS** and **RAW STUDIO PRO** are starting rates entered for review. Confirm them in `js/data.js`.
- **RAW DIGITAL** and **RAW MART** show "quote on request" until prices are added.
- Images in `img/` are generated sample artwork, not photographs.
- GSAP, ScrollTrigger, Motion and the Inter font load from public CDNs. Without them the site still works; only the animations are skipped.

## Contact
+94 76 472 6963 · +94 70 427 6687 · info.mrraw@gmail.com

## Licence
© 2026 RAW ZONE. All rights reserved. The RAW ZONE name, logo and brand assets may not be reused without permission.
