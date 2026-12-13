# Consultancy Mania — website

Next.js 16 (App Router) + TypeScript. The design system from the Claude Design files is kept as plain CSS
in `app/globals.css` (colours, type, buttons, cards, layout), so the live site matches the approved design.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

Node 20 or newer.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, social links, office hours | `lib/site.ts` |
| Home page text, scholarships, FAQs, steps | `content/home.ts` and `app/page.tsx` |
| About / Contact / Study in Germany / Scholarships pages | `components/pages/*Content.tsx` |
| Header and menu | `components/Header.tsx` |
| Footer and closing call to action | `components/Footer.tsx` |
| Lead form (fields, wording) | `components/LeadForm.tsx` |
| Colours, fonts, spacing | `app/globals.css` (`:root` variables) |
| Privacy and terms (drafts) | `app/privacy/page.tsx`, `app/terms/page.tsx` |

## Leads (forms)

Both forms (home evaluation form and contact form) post to `/api/lead`. Set at least one of these in your
hosting environment variables (see `.env.example`):

1. **Google Sheet** — follow `docs/google-sheet-webhook.gs`, then set `LEADS_SHEET_WEBHOOK_URL`.
2. **Email** — create a free [Resend](https://resend.com) account, verify your domain, then set
   `RESEND_API_KEY`, `LEADS_TO_EMAIL` and `LEADS_FROM_EMAIL`.

Until one is set, leads are only written to the server log.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository. Framework is detected automatically.
3. Add the environment variables from `.env.example`.
4. **Settings → Domains**: add your domain and update its DNS as Vercel shows. SSL is automatic.

## Before launch checklist

- [ ] Real phone, WhatsApp number, email and social links in `lib/site.ts` (current values are placeholders).
- [ ] `SHOW_PLACEHOLDER_CLAIMS` in `app/page.tsx` stays `false` until you have real student numbers and
      visa-approval figures. The design's figures (1,200+ students, 96% visa rate, 80+ universities) are placeholders.
- [ ] Confirm the "100% refund guarantee" wording in the top bar matches your written package terms.
- [ ] Founder video and student stories: add real videos or remove the placeholders on the About page.
- [ ] Privacy policy and terms reviewed.
- [ ] Lead delivery tested end to end (submit a form, see it in the Sheet / inbox).
- [ ] Google Search Console + Google Analytics 4 set up; sitemap at `/sitemap.xml`.
- [ ] Image rights: confirm you have a licence for every photo in `public/img`.

## Not built yet (planned)h

- CV / transcript upload on the evaluation form (needs file storage, e.g. Vercel Blob or S3).
- Student portal (dashboard, documents, application tracking).
- CMS for scholarships and blog posts (Sanity) so non-developers can edit content.
