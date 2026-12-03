# RAW ZONE – The Creative Hub

React + Vite project based on the supplied RAW ZONE single-page website.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder.

## Project structure

```text
raw-zone-react-project/
├── public/
│   └── assets/
│       └── Logo2.png       # Supplied RAW ZONE logo
├── src/
│   ├── styles/
│   │   └── main.scss       # All website styles
│   ├── App.jsx             # React page mount
│   ├── content.html        # Website page sections and markup
│   ├── data.js             # Editable packages, prices, links and photo data
│   ├── main.jsx            # React entry point and animation libraries
│   └── site.js             # Navigation, animations, forms and interactions
├── .github/workflows/
│   └── deploy.yml          # Automatic GitHub Pages deployment
├── index.html
├── package.json
└── vite.config.js
```

## Where to edit things

- **Packages, prices, photos and social links:** `src/data.js`
- **Website text and page sections:** `src/content.html`
- **Colours, spacing, responsive layout and effects:** `src/styles/main.scss`
- **Interactions and animations:** `src/site.js`
- **Logo asset:** `public/assets/Logo2.png`

The page content is kept in one HTML fragment so the existing detailed layout can be maintained without rewriting every section. React mounts that page, while the site interactions are initialized from `site.js`.

## Publish with GitHub Pages

1. Create a new GitHub repository and upload the contents of this project folder.
2. Push the project to the `main` branch.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The included workflow builds and deploys the website automatically after each push to `main`.

For a GitHub Pages project URL, Vite is configured with `base: './'`, so built assets use relative paths.
