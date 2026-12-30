<div align="center">

# BLOOM CREATIVES

### Building Brands. Creating Impact.

An independent creative studio creating distinctive brand identities, visual campaigns and digital experiences.

[Website](https://bloom-creatives.pages.dev/) · [Repository](https://github.com/chenitha-co/bloom-creatives) · [Report an issue](https://github.com/chenitha-co/bloom-creatives/issues)

![Status](https://img.shields.io/badge/status-in%20development-8c63ff)
![Framework](https://img.shields.io/badge/Next.js- App-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-enabled-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-proprietary-lightgrey)

</div>

---

## About

**Bloom Creatives** is a creative studio based in Sri Lanka, working with brands and ideas worldwide. This repository contains the source code for the Bloom Creatives website.

The current codebase is an early Next.js foundation. The complete website, portfolio content, integrations and production workflows are still being developed. The live website and this repository may not yet represent the same release.

## Project status

> **Work in progress.** Do not treat this repository as a finished production release.

| Area | Status |
| --- | --- |
| Next.js App Router foundation | In progress |
| TypeScript configuration | Added |
| Responsive visual foundation | Initial implementation |
| Portfolio and gallery content | To be integrated |
| Supabase services | Environment template only |
| Authentication and client portal | Not implemented in this starter |
| Admin dashboard | Not implemented in this starter |
| Production deployment pipeline | To be configured |

## Technology

- **Next.js** — application framework and routing
- **React** — user interface
- **TypeScript** — typed application code
- **Tailwind CSS** — utility styling foundation
- **Sass** — optional stylesheet authoring
- **GSAP / ScrollTrigger** — animation
- **Framer Motion** — interface motion
- **Lenis** — smooth scrolling
- **Three.js** — optional 3D experiences
- **Supabase** — planned backend services
- **Lucide React** — interface icons

These are the tools currently declared in the project. Not every dependency is necessarily used by the current starter page.

## Getting started

### Requirements

- Node.js 20.9 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/chenitha-co/bloom-creatives.git
cd bloom-creatives
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Add the values for the services you configure. Never commit real credentials, access tokens, or private keys. The Supabase variables are optional until the related features are implemented.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Create a production build

```bash
npm run build
npm run start
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Repository structure

```text
bloom-creatives/
├── assets/                 # Existing project assets
├── src/
│   └── app/
│       ├── globals.css     # Global styles
│       ├── layout.tsx      # Root layout and metadata
│       └── page.tsx        # Home page
├── .env.example            # Environment variable template
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── LICENSE.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

The existing `assets/` directory is retained. Add new assets there in a clearly named subdirectory and reference them using paths appropriate to the app's public asset strategy.

## Design direction

The Bloom visual identity uses a premium dark foundation:

- Main background: `#000000`
- Accent: royal violet
- Typography: bold, editorial and high-contrast
- Motion: smooth, purposeful and respectful of reduced-motion preferences

Keep new UI consistent with the existing identity. Avoid introducing unrelated accent colours or changing established layouts without a clear requirement.

## Environment variables

See [`.env.example`](.env.example). Never put secret values in client-side variables. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

## Contributing

This is currently a proprietary project. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting suggestions or changes. A GitHub fork does not grant permission to reuse Bloom Creatives' code, brand identity, artwork or assets outside the permissions stated in [LICENSE.md](LICENSE.md).

## Security

Please do not publish credentials or vulnerabilities in public issues. Read [SECURITY.md](SECURITY.md) for responsible reporting guidance.

## Credits

Created and maintained for **Bloom Creatives**.

## License and usage

The project is proprietary and all rights are reserved unless written permission is granted. See [LICENSE.md](LICENSE.md) for the terms. Third-party dependencies remain subject to their own licenses.
