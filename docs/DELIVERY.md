# Ashana Technologies — delivery guide

Premium, frontend-only agency site (Next.js App Router). No backend, database, admin UI, or CMS.

---

## 1. Project folder structure

```
Ashana Technologies/
├── content/blog/              # MDX articles (+ _template.mdx)
├── docs/DELIVERY.md           # This file
├── public/                    # Static assets (portfolio covers, OG, etc.)
├── src/
│   ├── app/                   # Routes (pages, sitemap, robots, OG image)
│   ├── components/            # UI, layout, blog, portfolio, tools, motion, seo
│   ├── config/site.ts         # Brand, URL, WhatsApp, SEO defaults
│   ├── data/                  # Services, portfolio, pricing, tools, FAQs, nav
│   ├── hooks/
│   ├── lib/                   # blog, whatsapp, seo, json-ld, tools helpers
│   └── tools/                 # Client-side free tool implementations
├── .env.example
├── next.config.ts
└── package.json
```

---

## 2. Local setup

```bash
npm install
cp .env.example .env.local   # optional; see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Scripts**

| Command        | Purpose              |
|----------------|----------------------|
| `npm run dev`  | Development server   |
| `npm run build`| Production build     |
| `npm run start`| Serve production build |
| `npm run lint` | ESLint               |

---

## 3. WhatsApp configuration

1. Set your business number **digits only**, with country code (India: `91` + 10 digits).
2. Configure via **either**:
   - **Environment (recommended for production):**  
     `NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210` in `.env.local` / Vercel env vars  
   - **File:** `whatsappNumber` in `src/config/site.ts` (env overrides the file).
3. All CTAs use `src/lib/whatsapp.ts`:
   - `getGeneralEnquiryUrl()`, `getConsultationUrl()`, `getServiceEnquiryUrl()`, `getPricingEnquiryUrl()`
   - `buildStructuredEnquiryMessage()` for contextual prefills
   - `openWhatsApp()` for programmatic opens (client only)
4. Until the number is valid (8–15 digits), buttons render **disabled** (no broken links).
5. **Floating button:** site-wide in `layout.tsx` (`WhatsAppFloatingButton`).

**Test:** Click navbar “Let’s Talk”, hero CTA, a pricing card, and the floating button on mobile and desktop.

---

## 4. Add blog articles

1. Copy `content/blog/_template.mdx` to `content/blog/your-slug.mdx`.
2. Set frontmatter: `title`, `description`, `date`, `author`, `category`, `tags`, optional `featuredImage`, `published: true`.
3. Write MDX body below the frontmatter.
4. Rebuild or restart dev — post appears on `/blog` and `/blog/your-slug`.

Listing, metadata, and Article JSON-LD are generated from `src/lib/blog.ts`.

---

## 5. Add portfolio projects

1. Add cover (and optional gallery) under `public/portfolio/`.
2. Add a project object in `src/data/portfolio/projects.ts` (follow existing shape: slug, title, category, workType, copy, technologies, coverImage).
3. Use honest **concept** / **demo** labeling — no fake clients or metrics.
4. Static route: `/portfolio/[slug]` via `generateStaticParams`.

---

## 6. Change pricing

1. Edit `src/data/pricing/packages.ts` (tiers, INR/USD starting prices, features).
2. Service lines / sections: `src/data/pricing/` (index and related types).
3. Pricing page and home preview read from this data; WhatsApp messages use package + line name from `getPricingEnquiryMessage()`.

---

## 7. Deploy to Vercel

1. Push the repo to GitHub (or GitLab/Bitbucket).
2. Import in [Vercel](https://vercel.com) → New Project → select repo.
3. Framework preset: **Next.js** (default).
4. **Environment variables** (Production):
   - `NEXT_PUBLIC_SITE_URL` = `https://your-production-domain.com`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = your digits-only number
   - `NEXT_PUBLIC_BUSINESS_EMAIL` = optional
5. Deploy. Vercel runs `npm run build` automatically.
6. Point your domain in Vercel → Settings → Domains; update `NEXT_PUBLIC_SITE_URL` to match.

---

## 8. SEO launch checklist

- [ ] `NEXT_PUBLIC_SITE_URL` matches live domain (canonicals, sitemap, OG).
- [ ] WhatsApp number tested on production.
- [ ] Open `/robots.txt` and `/sitemap.xml` on production.
- [ ] Submit sitemap in Google Search Console + Bing Webmaster Tools.
- [ ] Spot-check metadata on home, services, one blog post, one portfolio case study (view source / social debuggers).
- [ ] Verify Organization / ProfessionalService JSON-LD (layout) and FAQ on home if enabled.
- [ ] Confirm 404 page and no horizontal scroll on 320px width.
- [ ] Run Lighthouse on home and one inner page (Performance, SEO, Accessibility, Best Practices).

---

## Maintenance principles

- **Single source of truth:** `src/config/site.ts` for brand and defaults.
- **Content in repo:** blog MDX, typed data files for portfolio/pricing/services/tools.
- **Enquiries:** WhatsApp only — no server-side lead storage on this architecture.

For questions about extending services or adding routes, follow patterns in `src/app/` and `src/data/`.