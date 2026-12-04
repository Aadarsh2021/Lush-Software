# Lush Software Development

Marketing website for Lush Software Development, built with Next.js App Router, React, TypeScript, Tailwind CSS, and Three.js.

## Requirements

- Node.js 22.10 or later
- npm (the repository includes `package-lock.json`)

## Local development

From the project directory, install the locked dependencies and start the development server:

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server supports hot reload.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run lint` | Lint the `src` directory with Oxlint |
| `npm run typecheck` | Check TypeScript types without emitting files |
| `npm run build` | Create and validate the production static export |
| `npm start` | Start the Next.js production server (for non-export deployments) |
| `npm test` | Run the enquiry URL unit tests |

## Production output

This project sets `output: 'export'` in `next.config.ts`. Run `npm run build` to generate the static website in `out/`. Deploy the contents of `out/` to any static hosting provider. The export includes the home page, `robots.txt`, and `sitemap.xml`.

Static export does not run a Next.js server in production. Server-dependent features such as API routes and server actions are not available in this deployment mode.

## Updating business details

The company name, phone numbers, WhatsApp link, address, and social links are defined in `src/data/lushData.ts`. Page metadata and the LocalBusiness structured data are in `src/app/layout.tsx`. Update both where applicable so the visible contact details and search metadata remain consistent.
