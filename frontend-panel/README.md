This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Demo scope (for jurors)

This admin panel is a functional demo. Several features are implemented end-to-end, while others use mocked data to showcase UX and flows without a full backend integration. Below is a quick map of what’s real vs mocked:

- Implemented
	- Admin login flow (frontend) proxies to backend: `POST /api/admin/auth/login` and sets an HTTP-only cookie `admin_auth_token`.
	- Token-based authorization on the panel pages via `GET /api/admin/auth/me` (checks presence of cookie on the frontend). In production, this would verify against the database.
	- Export All XLS endpoint in the backend: `GET /api/admin/export` validates `admin_auth_token` in the database and returns a generated XLSX file (Apache POI) from real DB entities (`ReportService`). The dashboard button calls `/api/admin/export` on the frontend and downloads the file.

- Mocked (demo data on the frontend)
	- Dashboard analytics and tables use generated mock data in `lib/mock-data.ts` (e.g., `generateMockUsageData`, `getVoivodeshipData`, `getCountyData`). These simulate realistic records, regions, and stats to present charts and tables.
	- Per-tab “Eksportuj XLS” buttons (Usage / Województwa / Powiaty) use client-side XLS generation via `lib/export-xls.ts` (xlsx library) purely from the mock data. These demonstrate export UX; the canonical “Export All” path is backed by the server.
	- `GET /api/admin/auth/me` currently only checks that the cookie exists; in a production setup it should verify the token using the backend (DB lookup) and return the admin’s data.

- Notes
	- Brand theme adopts the ZUS palette in `app/globals.css` (variables `--zus-*` and semantic tokens like `--primary`, `--secondary`, etc.).
	- WCAG considerations: colors for primary/secondary/contrast foregrounds are chosen to keep good legibility in light/dark.
	- For production: replace mock generators with real API calls, proxy frontend `/api/*` routes to backend (`BACKEND_URL`), and wire the “per-tab” exports to request server-side reports if needed.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
