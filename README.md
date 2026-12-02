# RAW ZONE – The Creative Hub

Official website for **RAW ZONE**, a Sri Lankan multi-disciplinary creative studio founded by Kanchuka Chamod Amarasinghe. Brand identity, photography, weddings, digital marketing, web development and creative gifts, with online package browsing and one-tap WhatsApp booking.

**Design system:** NEO NOIR 2030 – near-black (#080809), dark glass surfaces, red (#e10600) accents, white type.

## Features
- Floating glass navigation and cinematic hero with a 3D logo that follows the pointer
- Animated 3D spheres with scroll parallax (GSAP ScrollTrigger)
- Six interactive brand cards with 3D tilt: RAW GRAPHICS, RAW SHOTS, RAW MOMENTS, RAW STUDIO PRO, RAW DIGITAL, RAW MART
- Full photography price packages (graduation and wedding) with add-ons and booking terms
- Editorial portfolio, founder section, animated process timeline
- Booking and enquiry forms that open WhatsApp with the details pre-filled
- Responsive, keyboard-friendly, honours `prefers-reduced-motion`

## Tech stack
HTML · SCSS/CSS · Vanilla JavaScript · GSAP 3 + ScrollTrigger · Motion · Inter (Google Fonts). No build step needed to run.

## Project structure
```
index.html        page markup
scss/main.scss    styles (source)
css/main.css      compiled styles
js/data.js        packages, prices, WhatsApp number, photos
js/main.js        interactions and animation
assets/           logo
build.py          optional: compile SCSS + bundle to one file
```

## Customise
Edit `js/data.js`:
- `WA` – WhatsApp number (country code, no plus sign)
- `G` / `M` – graduation and wedding packages and prices
- `PHOTOS` – hero slideshow images, `GALLERY` – portfolio images, `FOUNDER` – founder portrait

Recompile styles after editing SCSS: `sass scss/main.scss css/main.css`

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository (files at the repo root).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<username>.github.io/<repository>/`.

## Contact
+94 76 472 6963 · +94 70 427 6687 · info.mrraw@gmail.com

## Licence
© 2026 RAW ZONE. All rights reserved. The RAW ZONE name, logo and brand assets may not be reused without permission.
