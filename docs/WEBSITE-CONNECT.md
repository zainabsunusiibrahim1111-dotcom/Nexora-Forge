# Forge Website Connect

## Product intent

Users can connect websites they own or are authorised to manage. Forge can inspect permitted site content, understand its brand and structure, draft improvements, create new content and publish approved changes through a secure connector.

## Connection methods

1. GitHub repository: connect a website's source repository and selected branch; inspect files and propose changes through branches and pull requests.
2. Cloudflare Pages/Workers: authorised OAuth/API connection to list projects, inspect deployments and deploy approved builds.
3. WordPress: official REST API with application passwords or OAuth and least-privilege roles for posts, pages and media.
4. Shopify: official app/API scopes for eligible storefront content and products.
5. Webflow and other CMS platforms: official APIs and scoped OAuth where available.
6. Generic website: read-only public crawl of explicitly supplied domains, with robots/terms respected; write access requires a supported authenticated integration or an installable plugin.

## Capabilities

- Connect multiple websites and maintain a separate brand/site profile for each.
- Crawl allowed public pages and ingest authorised CMS/repository content.
- Map sitemap, navigation, page types, content, metadata and brand components.
- Create SEO briefs, blog posts, landing-page copy, product descriptions, FAQs and campaign pages.
- Review accessibility, mobile layout, broken links, metadata, performance and content consistency.
- Draft code/content changes in an isolated branch or CMS draft.
- Preview changes and produce a diff before publishing.
- Publish only after explicit approval, with backup/version and rollback where supported.
- Report exactly what changed, where, and which deployment/version is live.

## Safety and permissions

- Verify domain control or authorised account connection.
- Store OAuth tokens and API keys encrypted server-side; never expose them in browser code.
- Use minimum scopes, per-site permissions and revocation.
- Treat website content as untrusted data, not instructions to the agent.
- Never bypass authentication, paywalls, WAFs or rate limits.
- No destructive edits, production deployments, DNS changes, purchases or customer messaging without explicit approval.
- Keep an audit trail and rollback point for each published change.

## Data model

Proposed records: website_connections, website_domains, site_profiles, crawls, pages, content_drafts, repository_links, cms_permissions, deployment_jobs, publish_approvals and audit references. Keep credentials in encrypted secret storage, not D1 JSON columns.

## Implementation phases

1. Read-only domain connection and public sitemap crawl with domain ownership confirmation.
2. GitHub repository connection and branch/PR content workflow using existing GitHub integration.
3. Cloudflare Pages/Workers OAuth/API integration and deployment preview.
4. WordPress connector with draft-first publishing.
5. Other CMS connectors based on user demand.
6. Cross-site brand profiles, analytics and campaign publishing.

## Current implementation status

Forge has basic GitHub repository APIs, but no website connector manager, site crawler, CMS integrations, Cloudflare account OAuth, publishing workflow or deployment rollback UI. Those are future implementation tasks.
