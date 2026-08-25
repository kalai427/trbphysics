# TRB Physics — Launch Checklist
**Domain:** trbphysics.in

---

## ✅ Already Fixed

- [x] `assets/og-banner.png` — created (1200×630, blue/purple gradient, "TRB Physics" branding), referenced by index.html
- [x] `favicon.ico` (root) + `assets/favicon.svg` — browsers no longer 404 on /favicon.ico
- [x] `robots.txt` — created, blocks scratch/tmp/templates folders
- [x] `sitemap.xml` + `sitemap.html` — regenerated, cover all **298** deployable pages (regen: `python scripts/generate-sitemap.py`)
- [x] `contact.html` — WhatsApp contact form wired (prefilled chat + direct button); only the number is missing (Step 1)
- [x] `index.html` — OG image tags + Twitter Card + Schema.org `EducationalOrganization` JSON-LD
- [x] Exam engine question bank — **300 questions** (200 free in `pg-trb/exam-engine/js/questions/` + 100 in `series/`)
- [x] Previous-year papers — 7 papers × 15 questions (105 total) in `resources/previous-papers.html`
- [x] Formula sheet — `resources/formula-sheet.html`
- [x] Dead links removed — 0 broken internal links (verified by automated sweep)
- [x] Dead UI removed — "Download PDF" sidebar buttons (81 pages) and Login/Sign Up header buttons (7 pages) deleted
- [x] Footer copyright normalized to © 2026 on all 219 pages
- [x] Removed sections fully cleaned — NET Physics, NEET, CBSE, Class 11/12, TN State Board (folders deleted, no links/sitemap references remain)
- [x] Test Series (PHP portal) — nav links removed; `online-exam/` code kept on disk for later setup

---

## 🔴 You Must Do Before Launch

### Step 1 — Contact Form (Email)
The contact form sends an email via `mailto:` to `contact@trbphysics.in`. 
1. Open `contact.html` → find the `mailto:contact@trbphysics.in` in the form script
2. Replace with your own email address
3. Test by submitting the form — your email client should open with the message pre-filled

---

### Step 2 — Add REAL Social Media Links (currently removed)
⚠️ All social icons were **removed** because placeholder handles (`@trbphysics` on YouTube/Telegram/Instagram/Facebook) point to **other people's channels** — e.g. `t.me/trbphysics` is a stranger's 858-subscriber channel.
Until you provide handles you actually own, the site has **no social links** (nothing broken, nothing pointing at competitors).
To restore: send your real channel/page URLs and they get wired into every page (header-top + footer) in one pass.
- [ ] YouTube channel URL
- [ ] Telegram channel/group URL
- [ ] WhatsApp number (for `https://wa.me/<number>`)
- [ ] Instagram / Facebook page URLs (if you have them)

---

### Step 3 — Choose a Hosting Platform (you have the domain; no hosting yet)
This is a **static HTML site** — cheap or free hosting works:

| Platform | Cost | How |
|---|---|---|
| **Netlify** (recommended) | Free | Drag & drop your folder at netlify.com |
| **GitHub Pages** | Free | Push to GitHub repo → enable Pages |
| **Cloudflare Pages** | Free | Connect GitHub → auto-deploy |
| **Hostinger** | ~₹99/mo | If you bought hosting with domain |

**Do NOT upload dev folders:** `tmp/` (build scripts). Keep `scripts/` local too if you don't want the generator scripts on the server — they aren't linked from any page.

---

### Step 4 — Connect Your Domain (trbphysics.in)
After deploying:
1. Go to your domain registrar (where you bought trbphysics.in)
2. Add a **CNAME record**: `www` → `your-site.netlify.app` (or your host's target)
3. Add an **A record**: `@` → your host's IP (shown in their dashboard)
4. In your host → Domain settings → Add custom domain → `trbphysics.in`
5. Enable **Force HTTPS** (free SSL via Let's Encrypt)

---

### Step 5 — Submit to Google Search Console
1. Go to **https://search.google.com/search-console**
2. Add property → `https://trbphysics.in`
3. Verify ownership (HTML file method is easiest)
4. Submit sitemap: `https://trbphysics.in/sitemap.xml`
5. Request indexing for the homepage

---

## 🟡 Soon After Launch (Week 1–2)

- [ ] Add real About page content — your name, qualifications, teaching experience
- [ ] Add author name to `<meta name="author">` tags (currently says "TRB Physics")
- [ ] Add Google Analytics or Plausible tag to track visitors
- [ ] Update the `sameAs` array in Schema.org JSON-LD with your social URLs (once they exist)
- [ ] Create actual downloadable PDFs for the Resources page (buttons currently go to the Resources hub, not individual PDFs)
- [ ] Set up the `online-exam/` PHP portal (Test Series) when you're ready — see `online-exam/README.md`

---

## File Count Summary
- Total deployable HTML pages: **298**
- Sections: PG TRB Physics (~120 incl. exam engine), General Knowledge (~72), Educational Psychology (~91), Resources (2 + formula sheet + previous papers)
- Question banks: PG TRB exam engine 300 MCQs, Edu Psychology exam engine 300 MCQs, Previous papers 105 MCQs
