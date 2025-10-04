# Eshkarn Singh — Portfolio (GitHub Pages-ready)

This is a static React (CDN) + Tailwind (CDN) portfolio that works on **GitHub Pages** without any build step.

## Why your previous version looked blank
The previous `script.js` used **JSX**, but the browser cannot run JSX directly unless it's compiled. We now include **Babel Standalone** in `index.html` and load `script.js` with `type="text/babel"` so it compiles on the fly.

## Run locally
- Open `index.html` by using a simple local server (recommended):  
  `python -m http.server` → open `http://localhost:8000/`
- Or deploy straight to GitHub Pages (instructions below).

## Deploy to GitHub Pages
1. Create a repo (e.g., `eshkarn-portfolio`) on GitHub.
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, Folder: **/** (root) → **Save**.
4. Wait ~1 minute. Your site will be at `https://<username>.github.io/<repo>/`.

## Customisations
- Edit text and sections in `script.js` (Hero, About, Projects, Experience, Contact).
- Connect a real resume PDF to the "Download Resume" button by replacing its `href` with a file path in the repo (e.g., `./Eshkarn-Singh-Resume.pdf`).

## Notes
- Babel Standalone is for convenience. For production you can migrate to Vite/Next to precompile JSX and assets.
