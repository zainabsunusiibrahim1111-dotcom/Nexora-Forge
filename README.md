# NEXORA FORGE

NEXORA FORGE is a cloud-first, free-first AI coding workspace designed to bring project context, multiple model providers, GitHub workflows and creative production into one secure environment.

## What's in this branch

- Responsive dark workspace UI with Ask, Build, Debug and Autonomous task modes.
- Cloudflare Worker API with Workers AI, OpenAI and Anthropic model adapters.
- GitHub repository listing, branches, file reads/writes and pull requests with approval gates.
- Visual Learning & Skill Studio for user-provided transcripts and notes.
- Dedicated Writer Studio with manuscript editor, local autosave, typewriter focus mode, word counts, font controls, AI suggestions and TXT/Markdown export.
- Voice & Audiobook Studio interface and production workflow.
- Website Connect interface for GitHub, Cloudflare Pages, WordPress, Shopify/Webflow and public read-only website workflows.
- Product specifications for advertising/video generation, UGC characters, Manager Brain, marketing and financial strategy.

## Product specifications

- [AI Advertising & Video Production Engine](docs/AI-ADVERTISING-VIDEO-ENGINE.md)
- [Writer Studio](docs/WRITER-STUDIO.md)
- [Voice & Audiobook Studio](docs/VOICE-AUDIOBOOK-STUDIO.md)
- [Website Connect](docs/WEBSITE-CONNECT.md)
- [Manager Brain](docs/MANAGER-BRAIN.md)
- [Creative Studio](docs/CREATIVE-STUDIO.md)
- [Marketing Department](docs/MARKETING-DEPARTMENT.md)
- [Financial Strategy Department](docs/FINANCIAL-STRATEGY-DEPARTMENT.md)

## Run locally

```bash
npm install
npm run dev
npm run dev:worker
```

## Deploy

See docs/DEPLOYMENT.md. Create a Cloudflare D1 database, replace the placeholder database ID in wrangler.toml, apply migrations and configure Worker secrets before API features can run.

## Important limitations

Writer Studio is an initial browser-local editor foundation. Manuscript cloud sync, robust DOCX/EPUB/PDF export, full manuscript retrieval and advanced editorial tools remain to be implemented. Voice generation and audiobook rendering are not connected yet. Website connections are interface/product direction only; secure OAuth, CMS publishing and Cloudflare account integration remain to be implemented. Video generation also requires suitable inference compute; application code alone cannot make GPU inference free.

This is not yet a Fable-equivalent autonomous coding agent. Terminal execution, isolated workspaces, full MCP execution, production deployment and several external integrations still need secure services and credentials. Never execute untrusted repository code inside the Worker.

Keep paid provider secrets unset unless you explicitly accept their costs. Free-tier quotas change. GitHub access does not provide model tokens.
