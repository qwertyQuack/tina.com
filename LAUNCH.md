# Launching www.tinalyjia.com

The site is plain HTML/CSS/JS with no build step: this folder *is* the website.
`tinalyjia.com` was unregistered as of 2026-12-10.

## 1. Buy the domain (~$10–15/yr)
Any registrar works: Cloudflare Registrar, Porkbun, Namecheap, or Netlify itself (step 2).
Buy `tinalyjia.com` (the `www.` version comes with it).

## 2. Host it free on Netlify (easiest)
1. Go to https://app.netlify.com/drop and sign up / log in.
2. Drag this whole `tina.com` folder onto the page. You get a live URL like `something.netlify.app`.
3. Site configuration → Domain management → Add a domain → `www.tinalyjia.com`.
   - If you bought the domain elsewhere, Netlify shows the DNS records to add at your registrar:
     a CNAME for `www` pointing to your `something.netlify.app` address, and an A/ALIAS record for the bare domain.
   - Netlify turns on HTTPS automatically once DNS is live (minutes to a few hours).
4. To update the site later: Deploys → drag the folder in again.

## Alternative: GitHub Pages
Push this folder to a GitHub repo, Settings → Pages → deploy from `main`.
The `CNAME` file in this folder already tells Pages to use `www.tinalyjia.com`.
At your registrar: CNAME `www` → `<your-username>.github.io`, and A records for the bare domain
to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.

## Before you launch, fill in
- `assets/js/looks.js`: every `[bracketed]` placeholder (one entry per project)
- `index.html`: bio, school, city, email, LinkedIn URL, R'ATELIER URL
- `assets/resume.pdf`: add your résumé (the links point here)
- `assets/img/`: your photos. In looks.js set `cover: "assets/img/look-01.jpg"`; in index.html follow the comment above the hero.
