# Ashana Technologies

Frontend for the Ashana Technologies studio site. Next.js App Router, TypeScript, and Tailwind CSS. **No backend** — content and data live in the repo; enquiries go to WhatsApp.

## Run

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

## Configuration

Brand, contact, and SEO defaults live in `src/config/site.ts`. Copy `.env.example` to `.env.local` for production URL and WhatsApp.

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, country code + number (e.g. `919876543210`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO and sitemap |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Optional footer / schema email |

Enquiry UX is centralized in `src/lib/whatsapp.ts` (structured prefilled messages, `wa.me` links). Buttons stay disabled until the number is valid.

## Full delivery guide

See **[docs/DELIVERY.md](docs/DELIVERY.md)** for folder structure, blog/portfolio/pricing workflows, Vercel deploy, and SEO launch checklist.
