# Digital Thread website

Public website and documentation of Digital Thread, built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build) and published on GitHub Pages by
`.github/workflows/pages.yml`. How to run and deploy it is in the root `README.md` ("Project
website"); this file describes where the content lives.

| Path | Content |
|---|---|
| `src/pages/index.astro` | Landing page (marketing). |
| `src/content/docs/docs/` | Documentation pages (Markdown / MDX), one folder per sidebar section. |
| `astro.config.mjs` | Site URL and base path, sidebar, theme, OpenAPI plugin. |
| `src/data/projects.ts` | Projects shown in "Where Digital Thread is used". |
| `src/components/` | Diagrams (architecture, node lifecycle), hero graphic, icons, site title, footer, EU funding note. |
| `src/styles/theme.css` | Engineering (ENG) colours and shared styles of the documentation; the landing page defines the same palette in `index.astro`. |
| `public/openapi/ext-api.json` | OpenAPI document of the External API, generated from the backend. |

## Rules for content

- **Public information only.** Nothing that is confidential or specific to a customer or research
  project: no partner names, use-case or demonstrator details, data, credentials or internal URLs.
  A project listed in `src/data/projects.ts` gets its name, logo, website and one approved sentence.
- **Describe what the code does.** Mark capabilities that are not finished as such, in
  `src/content/docs/docs/feature-status.md` and on the page that describes them.
- **Links between pages are relative** (`../governance/classification/`), so the site works under any
  base path. In `.astro` files, build links from `import.meta.env.BASE_URL`.
- Add a new page to the `sidebar` in `astro.config.mjs`.
