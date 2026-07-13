# ingcreators.com

Landing site for **ingcreators** — the creators network behind
[Annot](https://annot.work/),
[TesseraQL](https://ingcreators.com/tesseraql/),
[Hypermedia Components](https://ingcreators.com/hypermedia-components/), and
[BioLearn](https://biolearn.ai/).

Built with [Astro](https://astro.build/) as a pure static site, deployed to
Cloudflare Workers (Static Assets). See [DEPLOYMENT.md](DEPLOYMENT.md) for the
operational runbook.

## Development

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static build → dist/
npm run typecheck  # astro check
npm run preview    # serve the production build locally
```

## Brand

The design implements the shared brand system defined in
[`ingcreators/annot` → `brand/README.md`](https://github.com/ingcreators/annot/tree/main/brand):
dark navy `#0f1730` background, the three-color palette (blue `#7c9cff`,
green `#7ef0c5`, purple `#b391ff`), Sora typography (self-hosted in
`public/fonts/`), and the color grammar *left = green, right = purple,
connector = blue*.

`public/brand/` mirrors the canonical SVGs from the annot repo — edit them
there first, then copy here. `src/components/IconMark.astro` inlines the same
geometry for crisp rendering on the navy page background.

`public/og-image.png` is a committed artifact (1200×630) rendered from the
brand mark + Sora; regenerate it if the brand assets change.
