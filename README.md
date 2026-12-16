# PocketLedger marketing site

A single static page (HTML + CSS + a few lines of JS, no build step) that markets the PocketLedger web and mobile apps.

## Run it locally

No install and no build step. Open `index.html` directly in a browser, or serve the folder (fonts and images load the same either way):

```bash
python3 -m http.server 8080    # then open http://localhost:8080
# or
npx serve .
```

## Publish it anywhere

- **Vercel / Netlify (easiest):** drag the unzipped folder onto app.netlify.com/drop, done. Or `npx vercel` in this folder.
- **GitHub Pages:** push this folder to a repo, enable Pages on the main branch (root).
- **Cloudflare Pages:** create a Pages project and upload the folder.

## Before you publish

1. Replace every `href="#"` marked `data-app-link` with your live web app URL.
2. Replace the `data-store-link` button with your Play Store / App Store link, or an EAS build link.
3. Add your GitHub / LinkedIn URLs in the footer (marked in the HTML).
4. The screenshots in `assets/` are real captures of the app; replace them if the UI evolves.

## Files

- `index.html` - the whole page, sectioned: hero, features, screenshots, platforms, CTA, footer
- `styles.css` - the only stylesheet, dark theme matching the app
- `assets/` - dashboard and add-transaction screenshots from the real apps
