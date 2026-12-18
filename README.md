# Rahul Yadav — Biomedical Engineer Portfolio

A production-quality personal portfolio for a biomedical engineer, built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Your Content

All personal content lives in centralized data files — no need to touch components:

| File | Contains |
| --- | --- |
| `data/personal.ts` | Name, title, email, socials, hero/about copy, resume URL |
| `data/education.ts` | Academic timeline entries |
| `data/experience.ts` | Internships / work experience |
| `data/skills.ts` | Skill groups + areas of interest |
| `data/equipment.ts` | Medical technology gallery (12 items) |
| `data/projects.ts` | Project showcase |
| `data/certifications.ts` | Certifications & achievements |
| `data/notes.ts` | NEC license exam study notes (downloadable files) |

### Profile photo

Replace the placeholder portrait: drop your photo at `public/images/profile.jpg` and set `profileImage: "/images/profile.jpg"` in `data/personal.ts`.

### Study notes (NEC license)

1. Put note files (PDF, DOCX, …) in `public/notes/`
2. Add an entry in `data/notes.ts` with `fileUrl: "/notes/<filename>"`
3. Each entry renders as a downloadable card in the **Notes** section

> Entries marked `[bracketed]` or `TODO` are placeholders — replace them with real information. Only list qualifications, experience, credentials, and notes that are real.

## Configuration

### Resume

Place your CV file at `public/resume.pdf`. The "Download CV / Resume" buttons link to `/resume.pdf` (change `resumeUrl` in `data/personal.ts` if your file has a different name/path).

### Contact form

The form posts to `app/api/contact/route.ts`. Delivery requires one of:

- **Resend** (recommended): set `RESEND_API_KEY` and `CONTACT_EMAIL` in `.env.local`
- **Webhook**: set `CONTACT_WEBHOOK_URL` to any HTTPS endpoint (Slack, Discord, CRM)

Without either configured, the API returns `503` and asks visitors to email directly — it never fakes a success.

Create `.env.local` (not committed):

```bash
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=you@yourdomain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Authentication (notes section)

The `/notes` section is protected by **Supabase Auth** (email + password).

1. Create a project at [supabase.com](https://supabase.com)
2. In **Project Settings → API**, copy the URL and anon public key into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

3. Create authorized users in **Supabase Dashboard → Authentication → Users → Add user** (or enable sign-ups in Auth settings if you want self-registration).

How it works:
- `proxy.ts` (Next.js 16 middleware) refreshes the session cookie and redirects unauthenticated visitors from `/notes*` to `/login`
- `app/login/page.tsx` renders the sign-in form; successful login redirects back to the requested page
- The navbar shows a Sign in / signed-in email + sign-out control
- Until env vars are set, auth is bypassed so the site still works locally

### Theme & SEO

- Light/dark theme toggle persists via `localStorage` (`theme` key), respects `prefers-color-scheme`, and is applied pre-hydration to avoid flash.
- Update `NEXT_PUBLIC_SITE_URL` for correct sitemap, robots, and Open Graph URLs.

## Tech Notes

- Next.js 16 App Router with `cacheComponents` (PPR) enabled.
- Tailwind CSS v4 theme tokens defined in `app/globals.css` (`@theme`).
- Scroll reveals via Framer Motion; animated ECG waveform is a lightweight inline SVG.
- All stock photography is from Pexels (free license) via `images.pexels.com`.
