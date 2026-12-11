# David Executive Career

Executive resume and career strategy portfolio website.
Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build into dist/
npm run preview  # preview the production build
```

## Routes

- `/` public portfolio site
- `/admin` private admin portal (leads, testimonials/FAQs, site metrics)

Your host must serve `index.html` for every path so `/admin` works on refresh. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included.

## Admin portal and data

**Preview mode (default, no setup):** data is stored in the browser's `localStorage`, and the admin is protected by a passcode (`david-admin-preview`, or set `VITE_ADMIN_PASSCODE`). Use this to test only:
- The passcode is bundled into the site's JavaScript, so it is **not real security**.
- Submissions are saved on the visitor's own browser, so **you will not see real visitors' leads** from another device.

**Production mode (Supabase):**
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. In Authentication, **disable new sign-ups**, then create your admin user manually. The policies treat any signed-in user as an admin.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (also set them in your host's environment settings).

With Supabase on, `/admin` uses email and password login, leads and resumes are stored in your project (resumes in a private bucket), and testimonials, FAQs and metrics are shared across all visitors.

## Before you launch

- **Logo:** `public/logo.png` is your real logo (background removed) and `public/favicon.png` is the square tab icon cut from the DC mark.
- **Testimonials:** the defaults in `src/data/defaults.ts` are samples with fictional people. Replace them in the admin, then set `SHOW_SAMPLE_NOTICE` to `false` in `src/components/Wins.tsx`.
- **Metrics and company names:** only publish figures you can verify (`Metrics` tab in admin, `Ticker.tsx`).
- **Sample resumes:** the case studies in `src/data/sampleResumes.ts` are fictional and labelled as illustrative.
- **Packages:** shown as "Custom Engagement, By Consultation Only". No prices appear on the site. Edit tiers in `src/data/packages.ts`.

## Structure

```
src/
  App.tsx
  BookingContext.tsx        shared open/close state for the booking modal
  pages/                    Home.tsx, Admin.tsx
  data/                     sampleResumes.ts, packages.ts, defaults.ts
  lib/                      store.ts (localStorage or Supabase), useContent.ts
  components/
    Navbar, Hero, Ticker, Metrics, BeforeAfterViewer,
    Process, CareerCapsule, Wins, FAQ, BookingModal, Footer
    admin/ LeadsTab, ContentTab, MetricsTab
```
