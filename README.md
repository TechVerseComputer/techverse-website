# TechVerse website

Plain static site (HTML + `styles.css` + a small `main.js`, no build step) in `site/`.

- Preview locally: `npx serve site`, then open the printed URL.
- Deploy free on Vercel: push this folder to a new GitHub repo, import it in Vercel, keep the default settings
  (`vercel.json` points Vercel at `site/`). No build command is needed.
- The site URL is assumed to be `https://techverse.vercel.app`. If Vercel gives a different address, replace it
  in every `site/**/*.html`, `site/sitemap.xml` and `site/robots.txt`.
- Header and footer are repeated on each page; change them in all six HTML files.
