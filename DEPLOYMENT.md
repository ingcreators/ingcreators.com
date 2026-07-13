# Deployment

The operational runbook for the ingcreators.com landing site: the manual steps
performed in the Cloudflare dashboard, so a fresh maintainer can re-provision
(or audit) the deployment without archaeology. The setup mirrors the sibling
deployments (`ingcreators/tesseraql` → `docs-site/DEPLOYMENT.md`,
`ingcreators/hypermedia-components` → `DEPLOYMENT.md`, and the
`annot-marketing` worker in `ingcreators/annot`).

> **Terminology.** Cloudflare has unified the old "Pages" product into Workers
> via **Workers Static Assets**. This runbook describes the unified Workers
> flow.

## What ships where

| Surface | Source | Build output | Host |
| --- | --- | --- | --- |
| Landing site | repo root (Astro) | `dist/` | Cloudflare Workers (Static Assets) |

## URL layout on the zone

Cloudflare resolves overlapping Worker routes by longest-prefix match, so this
worker's catch-all coexists with the per-product docs workers:

| Route | Worker | Repo |
| --- | --- | --- |
| `ingcreators.com/*` | `ingcreators-landing` (**this repo**) | `ingcreators/ingcreators.com` |
| `ingcreators.com/tesseraql/*` | tesseraql docs | `ingcreators/tesseraql` |
| `ingcreators.com/hypermedia-components/*` | hypermedia-components docs | `ingcreators/hypermedia-components` |

## Repo-side artifacts

| File | Purpose |
| --- | --- |
| [`wrangler.jsonc`](wrangler.jsonc) | Worker config. Points the Static Assets binding at `dist/`, claims the `ingcreators.com/*` catch-all route. No Worker script. |
| [`public/_headers`](public/_headers) | Long-cache for fingerprinted `_astro/*` assets and `fonts/*`, revalidate for HTML, baseline security headers. Astro copies this into the build root. |

## Cloudflare Workers — initial setup (one-time)

### Step 1 — Create the Worker

Cloudflare dashboard → **Workers & Pages → Create → Import a repository
(Workers Builds)**: authorize the Cloudflare GitHub app on
`ingcreators/ingcreators.com`, production branch `main`.

### Step 2 — "Set up your application" form

| Field | Value |
| --- | --- |
| Project name | `ingcreators-landing` |
| Build command | `npm ci && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Builds for non-production branches | ☑ checked |
| **Advanced — Non-production branch deploy command** | `npx wrangler versions upload` |
| **Advanced — Path** | *(leave empty / `/`)* — `wrangler.jsonc` lives at the repo root |
| API token | **+ Create new token**; accept the default scoped token |

Why these values:

- The build command is the one CI also runs
  (`.github/workflows/ci.yml`), so green CI implies a clean Cloudflare build.
- `npx wrangler deploy` reads `wrangler.jsonc` and uploads `dist/` as Static
  Assets.
- `npx wrangler versions upload` creates an un-promoted preview version — PR
  previews.

### Step 3 — Route / DNS

`wrangler.jsonc` declares the `ingcreators.com/*` route (zone
`ingcreators.com`), which is attached automatically on the first
`wrangler deploy`. Verify in the dashboard that:

1. The zone has a DNS record for the apex (a proxied `A`/`AAAA` dummy record
   such as `192.0.2.1`, or an existing proxied record) so Cloudflare serves
   the hostname at all.
2. The existing `/tesseraql/*` and `/hypermedia-components/*` routes are still
   attached to their own workers (longest-prefix match keeps them winning for
   those paths).

### Step 4 — www redirect (optional but recommended)

Zone-level, not part of this worker: **Rules → Redirect Rules** — redirect
`www.ingcreators.com/*` → `https://ingcreators.com/$1` (301). Requires a
proxied DNS record for `www`.

## Day-to-day

- Push to `main` → Workers Builds runs the build and deploys to production.
- Open a PR → Workers Builds uploads a preview version (not promoted).
- Manual deploy from a workstation: `npm run build && npx wrangler deploy`
  (requires `wrangler login` or `CLOUDFLARE_API_TOKEN`).
