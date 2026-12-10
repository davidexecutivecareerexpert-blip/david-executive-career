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

## Before you launch

- **Logo:** `public/logo.png` is a placeholder. Replace it with your real logo (same filename).
- **Testimonials:** `src/components/Wins.tsx` contains sample testimonials with fictional people. Replace them with real, permissioned client stories, then set `SHOW_SAMPLE_NOTICE` to `false`.
- **Metrics and company names:** the stats (`94%`, `+$48K`, `1,200+`) in `Metrics.tsx` and the company list in `Ticker.tsx` should reflect real, verifiable results.
- **Pricing and ROI:** package prices and ROI figures in `Capsule.tsx` are placeholders.
- **Booking form:** `BookingModal.tsx` validates and shows a confirmation but does not send data anywhere yet. Connect it to your email service, Formspree or a backend (see the `TODO`).
- **FAQ answers:** edit `FAQ.tsx` so turnaround times and policies match what you actually offer.

## Structure

```
src/
  App.tsx
  BookingContext.tsx        shared open/close state for the booking modal
  components/
    Navbar, Hero, Ticker, Metrics, BeforeAfter,
    Process, Capsule, Wins, FAQ, BookingModal, Footer
```
