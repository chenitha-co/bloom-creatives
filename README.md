# BLOOM CREATIVES

A premium, responsive creative portfolio for BLOOM CREATIVES, built with Next.js, React and TypeScript and exported as static files for Cloudflare Pages.

## Stack
- Next.js App Router
- React + TypeScript
- CSS and Lucide icons
- Supabase Auth, Database, Storage and Edge Functions

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run lint
npm run build
```
The static site is generated in `out/`. Cloudflare Pages should use `npm run build` as its build command and `out` as its output directory. `wrangler.toml` also declares the Pages output directory.

## Private areas
- Admin dashboard: `/pages/admin.html`
- Client portal: `/pages/client-portal.html`

Both pages are excluded from search indexing and require Supabase authentication. Admin access is enforced by the database and Edge Functions, not by hiding the URL.

## Backend
The existing Supabase project provides client profiles, projects, project files, contact enquiries and client feedback. Never put a Supabase service-role key or Resend API key in browser code. Public frontend keys are intentionally publishable; table access is controlled by Row Level Security.

## Brand direction
- Pure black foundation with neutral white and grey typography
- Outfit typeface
- Responsive layouts and restrained motion
- Performance-first interactions and reduced-motion support

BLOOM CREATIVES — Designing the next visual era.
