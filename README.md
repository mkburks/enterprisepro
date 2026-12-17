# EnterprisePro

**Client onboarding, branded portals and audit trails for service providers in regulated industries.**

![ci](https://github.com/myblackguard/enterprisepro/actions/workflows/ci.yml/badge.svg) ![React](https://img.shields.io/badge/React-18-61dafb) ![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3ecf8e) ![License: MIT](https://img.shields.io/badge/License-MIT-green)

You run a consulting or services firm. Your clients answer to ITAR, HIPAA or ISO 9001 auditors. Onboarding them means a dozen emails, three spreadsheets and a shared drive nobody can find.

EnterprisePro gives you one place for it:

- **Your team** gets a command center: send setup links, track every client's progress.
- **Your client** gets a branded portal: company details, logo, agreements, next steps.
- **Your auditor** gets a trail: who did what, when.

> Originally built in [Lovable](https://lovable.dev) as "Enterprise Ops Engine". This repo is the cleaned-up, security-hardened version.

## What works today

| Area | Status |
|---|---|
| Sign up / sign in (Supabase Auth) | ✅ Working |
| Provider creates a client setup link (expires in 1–30 days) | ✅ Working |
| Provider tracks invitations: pending, in progress, completed, expired | ✅ Working |
| Client 6-step setup: welcome → company details → branding → agreements → initial setup → done | ✅ Working, saved to Postgres |
| Row-level security + token-checked database functions | ✅ Working, 8 database tests |
| `/demo` workspace: client portals, audit log, automations, document AI, messaging | 🎭 Interactive demo with fictional sample data |
| AI document extraction, automations, messaging, analytics | 🗺️ Designed in the demo, not built yet |
| Dashboard compliance badges and system status | 🗺️ Placeholder UI, not connected to real checks |

The demo runs without any backend, so you can click through everything in under a minute.

## Security: what changed from the prototype

The Lovable version had four database policies that said `USING (true)`. In plain terms: **anyone with the public app key could list every client invitation**, including emails and the secret setup tokens, and could create or overwrite any client's profile.

This repo fixes that with migration [`20261215000000_secure_client_setup.sql`](supabase/migrations/20261215000000_secure_client_setup.sql):

- **No direct table access for visitors.** The open policies are dropped.
- **Clients go through 5 database functions.** Each one checks the setup token first: it must exist, not be expired, and not be completed.
- **Steps run in order.** You can't finish setup before accepting the agreements.
- **Inputs are checked.** Required fields, length limits, hex colors, image-only logos up to 2 MB.
- **One profile per invitation.** Duplicate rows from the old code are cleaned up, then blocked.
- **Providers stay in their lane.** They can only see, or create, their own invitations.

[`supabase/tests/run.mjs`](supabase/tests/run.mjs) proves it on a real Postgres engine (PGlite). It includes a regression test showing the original policies leaked data, so the fix can't quietly come undone.

> **Running the Lovable version?** Apply the second migration to that database too. The prototype's live data is exposed until you do.

## Try it

**Demo only (no backend needed):**

```bash
git clone https://github.com/myblackguard/enterprisepro.git
cd enterprisepro
npm install
npm run dev          # http://localhost:8080/demo
```

**Full app with Supabase:**

1. Create a project at [supabase.com](https://supabase.com) (the free tier works).
2. Apply both files in `supabase/migrations/`, in order. Use the SQL editor, or `supabase db push` with the [Supabase CLI](https://supabase.com/docs/guides/cli).
3. Copy `.env.example` to `.env.local` and add your project URL and publishable (anon) key.
4. Run `npm run dev`, sign up at `/auth`, and send yourself a setup link from **Client Portal Setup**.

Never put the `service_role` key in `.env.local`. Anything starting with `VITE_` ships to the browser.

## Deploy

It's a static Vite app, so any static host works.

- **Vercel:** import the repo. `vercel.json` handles page routes.
- **Netlify:** import the repo. `public/_redirects` handles page routes.

Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as environment variables to turn on sign-in. Leave them out and you get a demo-only site, which is a fine portfolio link.

## Checks

```bash
npm run typecheck    # TypeScript
npm run lint         # ESLint
npm test             # 10 app tests (Vitest + Testing Library)
npm run test:db      # 8 database security tests (Postgres via PGlite)
npm run build
```

CI runs all five on every push.

## How it's built

```
src/
  pages/                 landing, sign-in, dashboards, client setup
  components/client/     the 6-step client setup flow (calls database functions only)
  components/provider/   create and track setup links
  components/demo/       the /demo workspace (sample data, no backend)
  contexts/AuthContext   Supabase session handling
  integrations/supabase  client + generated types
supabase/
  migrations/            schema, row-level security, setup functions
  tests/run.mjs          database tests on PGlite
```

**Stack:** React 18 · TypeScript · Vite · Tailwind · shadcn/ui · Supabase (Postgres, Auth, RLS)

## Roadmap

- Email setup links automatically (today the provider copies the link)
- Save the answers from the "Initial Setup" step
- Logo upload to Supabase Storage instead of data URLs
- Provider-defined onboarding steps and next-step templates (`provider_standards` table is ready)
- Real audit log table fed by database triggers
- Build out the demo features: document AI, automations, messaging

## Built by

**Michael Burks Jr.** I build AI agents, Claude skills and operator dashboards for small businesses. Then I put guardrails on them.
More work: [github.com/myblackguard](https://github.com/myblackguard)

What's the one onboarding step your clients always get stuck on?

## License

MIT. Compliance names (ITAR, HIPAA, ISO 9001, SOC 2) describe who the product is for. They are not certifications of this code.
