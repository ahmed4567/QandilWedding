# Wedding Invitation Landing Page

Static single-page site for sharing your wedding invitation link. Built with
plain HTML/CSS/JS — no build step, so it deploys straight to GitHub Pages.

## Customize

Open `index.html` and replace the bracketed placeholders:
- `[Partner Name]` (appears in a few places, including the `<title>`)
- Ceremony/reception time and venue in the **Details** section
- `[GOOGLE_MAPS_LINK]` — link to your venue on Google Maps
- `[RSVP_LINK]` — a Google Form, Formspree endpoint, or WhatsApp link
- `[RSVP deadline date]`
- Optional: uncomment the **Gallery** section and add photos to `assets/`

Colors and fonts live at the top of `css/style.css` under `:root` if you want
to adjust the palette.

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `ahmed-partner-wedding`)
2. Push these files to the `main` branch:
   ```
   git init
   git add .
   git commit -m "Wedding invitation site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
5. Optional custom domain: add a `CNAME` file with your domain name at the repo root, and configure DNS per GitHub's docs

## Notes

- The floating jellyfish/butterflies are generated in `js/main.js` from small
  inline SVGs with randomized position, size, and timing — no images or
  external animation libraries needed.
- Motion is disabled automatically for visitors with `prefers-reduced-motion` set.
- No backend: the RSVP link should point to an external form service since
  GitHub Pages only serves static files.