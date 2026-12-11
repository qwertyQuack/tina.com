# www.tinalyjia.com — how this site is hosted

Plain HTML/CSS/JS, no build step. Hosted free on **GitHub Pages** from the `main` branch
of github.com/qwertyQuack/tina.com. Every push to `main` goes live in about a minute.

## Updating the site
1. GitHub Desktop → **Fetch origin** / **Pull** (always first)
2. Edit files
3. GitHub Desktop → write a note → **Commit to main** → **Push origin**
   (or edit straight on github.com with the ✏️ pencil → Commit changes)

Where things live:
- `assets/js/looks.js`: every project (catalogue folders + project pages)
- `index.html`: About page; the flip board's words are in `PHRASES` near the bottom
- `assets/img/`: photos · `assets/resume.pdf`: résumé download

## One-time setup (GitHub Pages + domain)
1. GitHub repo → Settings → General → Danger Zone → **Change visibility → Public**
   (free accounts can only publish Pages from public repos)
2. Settings → **Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
   Custom domain should read `www.tinalyjia.com` (from the `CNAME` file).
3. Netlify (domain was bought there, so DNS lives there):
   a. Project *tinalyjia* → Manage → Name and address → **remove** `tinalyjia.com` and `www.tinalyjia.com`
   b. Team → **Domains** → tinalyjia.com → DNS records. Delete the old NETLIFY records, then add:
      - A     `@`    185.199.108.153
      - A     `@`    185.199.109.153
      - A     `@`    185.199.110.153
      - A     `@`    185.199.111.153
      - CNAME `www`  qwertyquack.github.io
   c. Optional: Manage → Build and deploy → Repository → **Unlink**, so pushes stop using Netlify credits.
4. Back in GitHub → Settings → Pages: wait for the DNS check to pass, then tick **Enforce HTTPS**.

The domain renews through Netlify once a year: keep that.
