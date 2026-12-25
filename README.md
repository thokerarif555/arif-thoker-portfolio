# ARIF THOKER — Personal Developer Portfolio

A minimal, dark, responsive personal portfolio built with **React**, **Vite**, **Vanilla CSS**, and **Lucide Icons**. Designed for clarity, real functionality, and effortless customization — even directly from a mobile code editor like Acode or Termux.

---

## Project Structure

```text
arif-thoker-portfolio/
├── index.html                  # SEO metadata, Open Graph tags, favicon, fonts
├── vite.config.js              # Relative base path ('./') for portable deployment
├── package.json
├── public/
│   ├── favicon.svg             # Custom monochrome SVG favicon
│   ├── og-preview.jpg          # Open Graph / social sharing preview banner
│   ├── 404.html                # Standalone 404 page matching the design system
│   └── robots.txt
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Layout, scroll-spy navigation, 404 fallback
    ├── index.css               # Design tokens, dark theme, responsive styles
    ├── assets/                 # Optimized project preview visuals
    │   ├── veloce-typing.jpg
    │   ├── vaultx.jpg
    │   ├── sheru-ai.jpg
    │   ├── suhail-steel.jpg
    │   └── dukaanflow.jpg
    ├── data/                   # Centralized easy-to-edit config files
    │   ├── siteConfig.js       # Name, bio, availability, links, form settings
    │   ├── skills.js           # Categorized skills (Current / Learning / Future)
    │   ├── projects.js         # Project cards, statuses, planned features, URLs
    │   └── services.js         # Services list & Why Work With Me points
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectModal.jsx
        ├── Services.jsx
        ├── WhyWorkWithMe.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── NotFound.jsx
        └── Reveal.jsx
```

---

## Easy Customization

All personal content is centralized in `src/data/` so you can update the site quickly without touching layout or CSS:

1. **Personal details, links, availability & profile photo** — edit `src/data/siteConfig.js`:
   - Change `availability.enabled`, `availability.status` (`'available' | 'limited' | 'busy'`), and `availability.label` to manually control the Hero availability indicator.
   - Set `profileImage` to a real photo path (e.g. `'./profile.jpg'` after placing it in `public/`) to replace the developer code card in the Hero section.
   - Add a verified `social.whatsappNumber` (with country code, digits only, e.g. `'919876543210'`) to automatically reveal the WhatsApp contact card.
   - Set `contact.formEndpoint` to a public form endpoint URL (for example, Formspree) to send inquiries directly. Never place private API keys or secrets in frontend code. When left empty, the form validates inputs and opens a pre-filled `mailto:` email draft with a one-click copy fallback.

2. **Projects & external links** — edit `src/data/projects.js`:
   - Live Demo, GitHub, and APK Download buttons remain **hidden** until valid URLs are configured (`liveUrl`, `githubUrl`, `apkUrl`).
   - For **Veloce Typing**, the reference image URL (`https://typingspeed.xo.je/logo.png`) was saved under `referenceAssetUrl` because it points to a `.png` file rather than a live application page. Once you confirm the live web URL, paste it into `liveUrl`.
   - For **VaultX (v1.0.0)**, paste your verified APK download link into `apkUrl` to enable the Download APK button.

3. **Skills** — edit `src/data/skills.js`:
   - Each skill is tagged with `stage`: `'current'`, `'learning'`, or `'future'`.

4. **Services & value proposition** — edit `src/data/services.js`.

---

## Local Development & Build

### Prerequisites
- Node.js 18+ (22 LTS recommended)
- npm

### Install & Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build
```bash
npm run build
```
The compiled, production-ready static files are generated inside `dist/`.

To preview the production build locally:
```bash
npm run preview
```

---

## Deployment Instructions

> **Note:** No hosting credentials are configured in this workspace, so the site has **not** been deployed automatically. Use any of the free static hosting options below to publish `dist/` or your GitHub repository.

### Option 1: GitHub Pages (Recommended)
1. Create a new GitHub repository under your account (`aarifthokerr-tech`), e.g. `portfolio`.
2. Push this project folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/aarifthokerr-tech/portfolio.git
   git push -u origin main
   ```
3. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
         - uses: actions/deploy-pages@v4
   ```
4. In GitHub → **Settings → Pages → Source**, select **GitHub Actions**.
   Because `vite.config.js` already uses `base: './'`, all assets load cleanly on both `https://aarifthokerr-tech.github.io/portfolio/` and custom domains.

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Click **Deploy**.

### Option 3: Netlify
1. Go to [netlify.com](https://netlify.com) and connect your GitHub repository (or drag and drop the generated `dist/` folder into Netlify Drop).
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. Click **Deploy site**.

---

## Verification Checklist
- Responsive layout across mobile (375px), tablet (768px), and desktop (1280px+)
- Smooth scroll navigation and active section tracking
- Working mobile navigation drawer (`Escape` closes drawer)
- Interactive Skills stage highlighting (Current / Learning / Future)
- Working Project category filters (`All`, `Websites`, `Applications`, `AI Projects`)
- Accessible Project Details modal with conditional external links
- Client-side Contact Form validation with `mailto:` fallback and copy-message button
- Standalone `public/404.html` and in-app 404 fallback view
- SEO metadata, Open Graph preview image, Twitter card metadata, and custom SVG favicon
