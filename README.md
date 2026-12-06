# NEXORA FORGE

NEXORA FORGE is a cloud-first, free-first AI coding workspace. It is designed to bring project context, multiple model providers, GitHub workflows and tool connections into one secure development environment.

## What's in this branch

- Responsive dark workspace UI with Ask, Build, Debug and Autonomous task modes.
- Cloudflare Worker API with server-side model adapters for Workers AI, OpenAI and Anthropic.
- Automatic fallback across configured model providers.
- D1 schema for durable task records, MCP server registry and audit events.
- GitHub repository listing, branch listing/creation, recursive file tree, file reads/writes and pull request creation.
- Explicit approval flags for GitHub write operations.
- MCP endpoint registry (disabled by default).
- Deployment and security guidance in docs/DEPLOYMENT.md.

## Product direction

Forge is intended to work as a project manager and creative department as well as a coding agent. See the [Manager Brain specification](docs/MANAGER-BRAIN.md), [Creative Studio specification](docs/CREATIVE-STUDIO.md), and [AI Advertising & Video Production Engine](docs/AI-ADVERTISING-VIDEO-ENGINE.md). The advertising engine defines UGC character creation, ad strategy and scripts, cinematic/video workflows, timeline editing, rendering, quality checks and a zero-budget operating strategy. These are product specifications; the full creative runtime is not yet implemented.

Forge also includes specifications for a [professional Marketing Department](docs/MARKETING-DEPARTMENT.md) and a [Financial Strategy Department](docs/FINANCIAL-STRATEGY-DEPARTMENT.md). These are defined product capabilities and safety requirements; live campaign management, financial data analysis and external actions still need their connectors and execution services.

## Run locally

```bash
npm install
npm run dev
npm run dev:worker
```

## Deploy

See [deployment guide](docs/DEPLOYMENT.md). You must create a Cloudflare D1 database, replace the placeholder database ID in wrangler.toml, apply migrations, and configure Worker secrets before API features can run.

## Important limitations

This is a working foundation, not yet a Fable-equivalent autonomous coding agent. Terminal execution, package installation, tests, live preview, full MCP protocol execution, OAuth sign-in, WhatsApp/Instagram and Cloudflare account deployment actions still require additional secure services and official credentials. Never execute untrusted repository code inside the Worker.

Keep OpenAI and Anthropic secrets unset unless you explicitly accept their costs. Workers AI quotas are limited and can change. GitHub access does not provide model tokens. Video generation also requires compatible inference compute; application code alone cannot make GPU inference free.
