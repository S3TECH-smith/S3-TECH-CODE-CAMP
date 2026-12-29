# S3 TECH CODE CAMP 🎓💙

Beginner-friendly full-stack web development school by **S3 Tech (Silver Smart Smith)**.

- **8 tracks, 50 lessons** — HTML, CSS proper styling, JavaScript, Python, React concepts, Node/Express/APIs/auth, SQL & databases, Git/GitHub/deployment
- Every lesson written for zero-experience learners: plain-English analogy, words to know, code with line-by-line breakdown, 💡 Remember / ⚠️ Watch out highlights, common mistakes, 🎯 challenge with hint + solution
- **9-project ladder** — portfolio → landing page → calculator → to-do → weather app → blog → e-commerce front → full-stack CRUD → capstone
- **Code Space playground** — HTML/CSS/JS editor with Run, live preview and console; real Python in the browser via Pyodide
- White / Dark theme switch (remembered per visitor), Code Space always dark blue
- Progress checklist saved in the visitor's browser (localStorage)
- Mobile friendly, no build step, no backend, no secrets

## Project structure

```
dist/                 <- publish folder (what Netlify serves)
  index.html
  favicon.svg
  css/style.css
  js/data.js          <- curriculum: 8 tracks, 50 lessons, 9 projects
  js/app.js           <- router, lessons, theme, Code Space
netlify.toml          <- publish = "dist", security headers
package.json
```

## Host it on Netlify via GitHub (auto-deploy)

1. Push this project to the GitHub repository **`S3TECH-smith/S3-TECH-CODE-CAMP`** (files at the repo root — not inside a zip, not inside an extra folder).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project → GitHub**.
3. Pick **S3-TECH-CODE-CAMP**. Netlify reads `netlify.toml`, so leave build command empty and publish directory as `dist`.
4. Click **Deploy**. Your site goes live on a `*.netlify.app` address.
5. Optional: **Domain management** → add your own custom domain.
6. From now on, every push to the repo's `main` branch auto-deploys the live site.

Already have a Netlify site? Link it instead: **Site configuration → Build & deploy → Continuous deployment → Link repository**, then choose the repo.

## Run locally

Open `dist/index.html` in a browser, or serve it:

```bash
npx serve dist
# or
python3 -m http.server -d dist 8080
```

Note: Python in Code Space loads the Pyodide engine from a CDN on first Run, so it needs internet. Everything else works offline.

## Updating lessons

Edit `dist/js/data.js` (tracks, lessons, projects), commit, push — Netlify redeploys automatically.


## Remove the "Powered by Netlify" badge

The badge that can cover the bottom navigation in a browser is injected by Netlify — it is not in this code, and it will not appear inside a Median.co app built from the Netlify URL. To remove it from the website too: Netlify dashboard → your site → **Site configuration → General → "Powered by Netlify" badge** (or Project configuration → General) → turn the badge off, then redeploy. The bottom nav also has extra padding so labels stay visible even while the badge is on.
