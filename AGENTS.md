# Project Agent Instructions

## Project and stack

Graphic designer portfolio. Repository: sunghoonthecheon/superbase.

- Next.js 16 App Router, TypeScript strict, React Server Components by default
- Tailwind CSS custom public components
- Payload CMS 3: /admin, REST /api, generated types and import map
- Supabase PostgreSQL: dedicated payload schema, portfolio_cms login role
- Supabase Storage: public portfolio-media bucket, optional Payload S3 adapter
- pnpm 11.25.0, Node.js 24.22.3+ (24.x), GitHub and Vercel
- Authentication: Payload Users for CMS administrators; no visitor sign-up

## Architecture

- Public routes live under src/app/(site). Payload owns src/app/(payload) with its own root layout. Never nest its RootLayout inside another html/body root.
- Collections: Users, Projects, Media. Site is a global. Configuration is payload.config.ts.
- Public queries must use overrideAccess:false and return only published projects. Drafts and user records must not leak via REST, Local API, metadata, or detail routes.
- First administrator creation is local-development only and requires PAYLOAD_ALLOW_FIRST_USER=true. Keep both REST and Users collection hook safeguards. Disable the local flag after setup.
- Use explicit Payload migrations in src/migrations. Keep adapter push:false. Never reset the remote DB to solve a migration problem.
- Payload tables live outside Supabase exposed schemas. Do not expose payload schema or grant anon/authenticated access. RLS is not currently enabled on these private CMS tables; Payload handles application access control, and the CMS role owns the tables.
- Do not give the CMS login role membership in another database role or access outside its schema without a concrete requirement.
- PostgreSQL TLS must validate the CA and hostname. certs/supabase-root.crt is a public CA file and is included in Vercel traces.
- Media is public. S3 credentials enable authenticated admin uploads; otherwise use existing Supabase public image URLs. Never fall back to local filesystem uploads on Vercel.
- S3 server uploads are limited to 4 MiB. Supabase Dashboard supports larger bucket uploads.
- Preserve design freedom in the public site. Do not add extra UI libraries, Auth services, animation, state libraries or analytics without a requirement.

## Verification and delivery

- Run pnpm check and pnpm build. CI must build without DB secrets.
- After content schema changes: generate types/import map, create and review a migration, apply it explicitly before deployment.
- Never commit .env*, DB passwords, PAYLOAD_SECRET, S3 keys, .vercel, caches or build output. Keep only .env.example tracked.
- Keep README and .env.example accurate. Treat older setup plans as history; the Payload migration plan supersedes Keystatic architecture.
- Inspect provider state before remote changes and verify provider responses before claiming deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
