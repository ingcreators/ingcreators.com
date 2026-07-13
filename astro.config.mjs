// @ts-check
import { defineConfig } from "astro/config";

// Astro config for the ingcreators.com landing site.
//
// Output: pure static HTML in `dist/`, served by a Cloudflare
// Workers static-assets binding that claims `ingcreators.com/*`.
// The existing `/tesseraql/*` and `/hypermedia-components/*`
// workers keep their longer-prefix routes, so this catch-all only
// fires for paths they don't own (same pattern as annot.work).
//
// `site` is the canonical absolute URL used for sitemap / OG
// metadata.
export default defineConfig({
  site: "https://ingcreators.com",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
