# Happiness Inside Journey

A modern, production-ready travel website for **Happiness Inside Journey** — a Bhutanese travel company.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Sanity CMS and EmailJS. Deploys to Vercel. No custom backend required.

---

## ✨ Features

- Elegant, responsive design inspired by Bhutanese landscapes
- Fully CMS-driven content via Sanity Studio (embedded at `/studio`)
- Pages: Home, About, Tours & Packages, Tour detail, Travel Information, Contact
- Search and category filtering on tours
- Contact form with EmailJS → Gmail delivery, honeypot spam protection, field validation
- SEO-friendly metadata, optimized images via `next/image` + Sanity CDN
- Instant content updates via webhook revalidation

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Fill in your Sanity + EmailJS credentials (see sections below)

# 4. Run the dev server
npm run dev
```

Open:
- Public site: http://localhost:3000
- Admin dashboard: http://localhost:3000/studio

---

## 1. Sanity Setup

### Create a Sanity project

```bash
npx sanity@latest init --env
```

- Choose "Create new project"
- Dataset name: `production`
- Output path: this repo root (keep existing files — say **N** to overwrite)

This writes your `NEXT_PUBLIC_SANITY_PROJECT_ID` to `.env.local`.

Alternatively, create a project at https://sanity.io/manage and copy the Project ID manually.

### Environment variables

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
```

### CORS

In https://sanity.io/manage → *API* → *CORS origins*, add:
- `http://localhost:3000`
- Your Vercel preview URL
- Your production domain (e.g. `https://happinessinsidejourney.com`)

Tick **Allow credentials**.

### Adding staff as CMS users

In https://sanity.io/manage → *Members* → **Invite members**.

Roles:
- **Administrator** — full access
- **Editor** — content editing (recommended for most staff)
- **Viewer** — read-only

### Deploying the Studio (optional)

The Studio is already available at `/studio` on your deployed site. If you also want a dedicated `yourname.sanity.studio` URL:

```bash
npx sanity deploy
```

---

## 2. EmailJS + Gmail Setup

1. Create a free account at https://www.emailjs.com
2. **Email Services** → Add new service → **Gmail** → connect the company's Gmail account via OAuth
3. **Email Templates** → Create a template using these variables (match the form fields in `src/components/ContactForm.tsx`):

```
From:    {{name}} <{{email}}>
Subject: [Website Enquiry] {{subject}}

Name:    {{name}}
Email:   {{email}}
Phone:   {{phone}}
Tour:    {{tour}}

Message:
{{message}}
```

4. **Account → General** → copy the **Public Key**
5. Add the three values to `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
```

6. In EmailJS → *Account → Security*: enable **Allowed origins** and list your domain(s). This prevents others from abusing your public key.

No Gmail password or OAuth token is ever exposed — EmailJS stores those securely on its servers.

---

## 3. Deploy to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Add all environment variables from `.env.local` into the Vercel project settings.
4. Deploy. Vercel auto-detects Next.js.

Your admin dashboard will live at `https://your-domain.com/studio`.

### Instant content updates (optional but recommended)

To make Sanity publishes propagate to the live site instantly:

1. Generate a secret: `openssl rand -hex 32`
2. Add `SANITY_REVALIDATE_SECRET=...` to Vercel env vars.
3. In https://sanity.io/manage → *API* → *Webhooks*, create one:
   - URL: `https://your-domain.com/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create / Update / Delete
   - Filter: *(leave empty — fires on all documents)*
   - Projection: `{ _type }`
   - HTTP method: POST
   - Secret: the one you generated

Without the webhook, content still updates every 60 seconds (ISR default).

---

## 4. For the Staff (Non-technical Guide)

### Logging in

Go to `https://your-domain.com/studio` and sign in with your invited email.

### What can you edit?

From the Studio sidebar (left):

| Document | What it controls |
|---|---|
| **Site Settings** | Company name, logo, contact info, social links, footer |
| **Homepage** | Hero slides, intro, featured tours, why-us, CTA banner |
| **About Us** | Story, mission, vision, values, team members |
| **Travel Information** | Travel info sections, FAQ references |
| **Tours & Packages** | All tours (add / edit / delete / reorder, prices, itinerary, images) |
| **Testimonials** | Guest quotes shown on the home page |
| **FAQs** | Linked from the Travel Information page |

### Common tasks

- **Replace a photo**: open any document → click the image → *Remove* → upload new → *Publish*
- **Add a tour**: Tours & Packages → *Create new tour* → fill fields → tick "Published" → *Publish*
- **Hide a tour** without deleting: untick **Published**
- **Mark as Featured** to show on the home page: tick **Featured**
- **Reorder featured tours**: Homepage → drag tours in the "Featured Tours" list

Changes go live within ~60 seconds (instant if the webhook is configured).

---

## 📂 Project Structure

```
.
├── sanity.config.ts            # Studio configuration
├── sanity.cli.ts               # CLI config (for sanity deploy)
├── next.config.ts
├── tailwind.config.ts
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Home
│   │   ├── about/
│   │   ├── tours/              # List + [slug] detail
│   │   ├── travel-info/
│   │   ├── contact/
│   │   ├── studio/[[...tool]]/ # Embedded Sanity Studio
│   │   └── api/revalidate/     # Webhook for live content updates
│   ├── components/             # Reusable UI (Navbar, Footer, Hero, Cards, Forms…)
│   ├── lib/                    # Types & utilities
│   └── sanity/
│       ├── client.ts
│       ├── env.ts
│       ├── fetch.ts
│       ├── image.ts
│       ├── queries.ts          # All GROQ queries
│       ├── structure.ts        # Studio sidebar structure
│       └── schemaTypes/        # All content schemas
```

---

## 🔒 Security Notes

- No secrets in frontend code. `NEXT_PUBLIC_*` keys are safe to expose by design.
- Admin access is controlled by Sanity's authentication (invite-only).
- Contact form uses honeypot + validation; EmailJS allowed-origins should be enabled.
- Revalidation webhook is signature-verified.

---

## 📦 Scripts

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm start        # Serve production build
npm run lint     # ESLint
npm run typegen  # Regenerate Sanity types (optional)
```

---

## Need help?

- Sanity docs: https://www.sanity.io/docs
- Next.js docs: https://nextjs.org/docs
- EmailJS docs: https://www.emailjs.com/docs

---

Built with care for the Kingdom of Bhutan 🇧🇹
