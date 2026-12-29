# BLOOM CREATIVES — Next.js + TypeScript migration

This branch is an isolated migration workspace. The production branch and
Cloudflare deployment are intentionally untouched.

## Current migration foundation
- Next.js App Router with TypeScript and strict type checking.
- Existing BLOOM CSS is imported without redesigning the visual system.
- Static-export configuration is selected as an initial Cloudflare Pages
  compatibility baseline.
- Existing HTML, JavaScript, assets and Supabase-backed pages remain available
  in the repository as the source of truth during page-by-page conversion.

## Required migration sequence
1. Move public assets into the Next.js public asset path while preserving URLs.
2. Convert the home page and shared navigation/footer into typed React components.
3. Convert Gallery, Pricing, Contact, Feedback and Digital Store.
4. Convert Admin and Client Portal without weakening Supabase authorization or RLS.
5. Port existing visual effects and interactions into lifecycle-safe client components.
6. Run production build, TypeScript checks, route checks and responsive regression tests.
7. Only after review, open a PR. Do not deploy this branch before validation.

## Important
The initial foundation is not a completed migration. Do not replace production
with this branch until all routes, forms, authentication and responsive layouts
have passed verification.
