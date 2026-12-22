// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightOpenAPI, { createOpenAPISidebarGroup } from 'starlight-openapi'

// Published as a GitHub Pages project site:
// https://engineering-research-and-development.github.io/digital-thread/
// With a custom domain, set SITE_URL to it and SITE_BASE to '/'.
const site = process.env.SITE_URL ?? 'https://engineering-research-and-development.github.io'
const base = process.env.SITE_BASE ?? '/digital-thread'
const repo = 'https://github.com/Engineering-Research-and-Development/digital-thread'

const externalApiGroup = createOpenAPISidebarGroup()

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Digital Thread',
      description:
        'Open platform for governed, multi-partner manufacturing workflows: graphical workflow editor, partner-scoped execution, classified file exchange, PROV-O provenance and AAS / DTDL / AutomationML interoperability.',
      logo: {
        light: './src/assets/brand/mark-on-light.png',
        dark: './src/assets/brand/mark-on-dark.png',
        alt: 'Digital Thread',
      },
      favicon: '/favicon.png',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base}/apple-touch-icon.png` } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}${base}/og-image.png` } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/site/` },
      customCss: ['@fontsource-variable/figtree', './src/styles/theme.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        Footer: './src/components/DocsFooter.astro',
      },
      plugins: [
        starlightOpenAPI([
          {
            base: 'docs/api/external',
            schema: './public/openapi/ext-api.json',
            sidebar: {
              label: 'API reference',
              group: externalApiGroup,
              collapsed: false,
              operations: { badges: true },
            },
          },
        ]),
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'docs' },
            { label: 'Quick start', slug: 'docs/getting-started' },
            { label: 'Feature status', slug: 'docs/feature-status' },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'Workflow model', slug: 'docs/concepts/workflows' },
            { label: 'Execution', slug: 'docs/concepts/execution' },
            { label: 'Roles, partners and products', slug: 'docs/concepts/roles' },
          ],
        },
        {
          label: 'Architecture',
          items: [
            { label: 'Overview', slug: 'docs/architecture/overview' },
            { label: 'Deployment and configuration', slug: 'docs/architecture/deployment' },
          ],
        },
        {
          label: 'Data',
          items: [
            { label: 'Files and storage', slug: 'docs/data/files' },
            { label: 'Data sources', slug: 'docs/data/data-sources' },
          ],
        },
        {
          label: 'Data governance',
          items: [
            { label: 'Classification and access', slug: 'docs/governance/classification' },
            { label: 'Access requests', slug: 'docs/governance/access-requests' },
            { label: 'Provenance and lineage', slug: 'docs/governance/provenance' },
            { label: 'Audit, retention and GDPR', slug: 'docs/governance/audit-retention' },
            { label: 'Security', slug: 'docs/governance/security' },
          ],
        },
        {
          label: 'Standards',
          items: [
            { label: 'Overview', slug: 'docs/standards' },
            { label: 'Asset Administration Shell', slug: 'docs/standards/aas' },
            { label: 'DTDL', slug: 'docs/standards/dtdl' },
            { label: 'AutomationML', slug: 'docs/standards/automationml' },
          ],
        },
        {
          label: 'Integration',
          items: [
            { label: 'External API guide', slug: 'docs/integration/external-api' },
            { label: 'Notifications and webhooks', slug: 'docs/integration/notifications' },
            externalApiGroup,
          ],
        },
      ],
    }),
  ],
})
