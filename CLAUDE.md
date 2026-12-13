# David Executive Career: project context for Claude

Executive resume and career-strategy website. React 18 + TypeScript + Vite, Tailwind CSS, Framer Motion, Lucide icons,
`react-router-dom` v6. Optional Supabase backend; without it everything runs from `localStorage` (preview mode).

## Build and verification
- After ANY edit run `npm run build` (`tsc -b && vite build`). It must finish with zero TypeScript errors. Fix them before committing.
- There is no test suite or linter configured. For behaviour changes, also load the affected page with `npm run preview`
  (port 4173) in a browser and exercise it; do not claim something works from reading the code alone.
- Run `git status -sb` before committing and make sure only intended files changed.

## Routes (`src/App.tsx`)
`/`, `/transformations`, `/services`, `/about`, `/insights`, `/articles`, `/book`, `/focus/:slug`, `/privacy`, `/terms`,
`/admin` (lazy loaded), `*` (NotFound). Hosting must rewrite every path to `index.html` (`vercel.json`, `public/_redirects`).

## Persistence (cache-first, optional Supabase)
- `src/lib/store.ts` exports `getSupabase()`: a `Promise<SupabaseClient>` or `null` when `VITE_SUPABASE_URL` /
  `VITE_SUPABASE_ANON_KEY` are not set. Always handle the `null` case (local-only mode).
- Site Builder (`src/lib/siteBuilder.ts`): reads and writes the `localStorage` cache `dec_site_builder_v1` first, then syncs with
  the Supabase `site_content` row `site_builder`. All loads and saves go through `mergeSiteBuilderConfig`.
- `mergeSiteBuilderConfig` MUST keep `focusLayout` (`'executive-brief' | 'deliverables-grid' | 'split-dossier'`) and
  `focusDeliverables` (trimmed, non-empty `string[]`) on BOTH built-in and custom sections (`applyFocusFields`).
  Invalid values are dropped, and merging an already-merged config must be lossless.
- Site settings (`src/lib/siteSettings.ts`): cache `dec_site_settings_v1`. When Supabase is configured, ONLY the fields in
  `PUBLIC_SETTING_KEYS` sync, via `site_content` row `site_settings`, and only an admin session can write.
- `site_content` is PUBLICLY READABLE (RLS: anon select). Never put secrets in it. `adminPasscode` and `autoPublishConfig`
  stay local-only on purpose. If you add a settings field, decide explicitly whether it is public.
- Other local keys: `dec_leads`, `dec_content_<key>`, `dec_site_builder_custom_default_v1`. Schema lives in `supabase/schema.sql`
  (re-run it in Supabase when it changes; sign-ups must be disabled because any signed-in user counts as an admin).

## Navigation and layout
- `FocusSectionPage.tsx`: never use a bare `navigate(-1)`. `handleBack` goes back only when react-router has earlier in-app
  history (`history.state.idx > 0`); otherwise it replaces to `fallbackBackTarget()`: `state.from`, `?from=admin` or an `/admin`
  referrer, else `/`. A visitor must never be sent to the admin login by default.
- A slug that is unknown or belongs to a hidden section shows the "Brief unavailable" state (noindex, with Home / Book / Back
  links). Do not fall back to showing some other section's content.
- `Footer.tsx`: 4-column grid (`md:grid-cols-[1.3fr_1fr_1fr_1.15fr]`). Its link columns include `/focus/...` links built from
  the Site Builder config and `/book` dossier / intake links.

## Content honesty (this is a live business site)
- Do not invent client testimonials, client names, statistics, credentials or "verified" badges. Default testimonials in
  `src/data/defaults.ts` and the sample resumes in `src/data/sampleResumes.ts` are illustrative: keep them clearly labelled
  until real, permissioned content replaces them.
- No public prices anywhere. Engagements are "Custom Scope / By Consultation Only".
- `Ticker.tsx` company names imply where clients landed roles. Only keep names that are true.

## Admin
- `/admin`: Supabase email and password login when configured; otherwise a preview-mode passcode (`VITE_ADMIN_PASSCODE`, default
  in code). The passcode is bundled into client JS, so it is NOT real security. Never describe preview mode as secure.
- Site Builder section `markup` is rendered with `dangerouslySetInnerHTML` after a regex strips `<script>` only. Treat it as
  trusted admin-authored content; do not widen who can write it.

## Git
- Another tool ("David career builder") also pushes to `main`. Always `git fetch` and rebase or fast-forward before pushing, and
  never force-push.
- Keep unrelated refactors out of focused commits. Commit messages: short imperative summary plus a line on why.
