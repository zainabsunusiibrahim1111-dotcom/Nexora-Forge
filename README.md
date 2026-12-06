# NEXORA FORGE

NEXORA FORGE is a cloud-first coding-agent workspace designed around a free-first architecture.

## Current status
This repository contains the initial product foundation. Provider execution, MCP credentials, GitHub write operations, Meta messaging, and isolated terminal execution are not enabled yet.

## Product principles
- Provider-independent model routing with explicit quota/error handling.
- GitHub-backed projects and checkpointed changes.
- MCP connections with per-tool permissions.
- Cloudflare-first application hosting.
- Isolated execution environments; never run untrusted project code in the web application process.
- Human approval for deployments, messaging, destructive actions, and production changes.

## Run locally
`npm install`
`npm run dev`

## Deployment
Designed for Cloudflare Pages as a static frontend initially. A secure backend and isolated execution service are required before enabling autonomous code execution.

## Roadmap
1. Workspace UI and project shell
2. Authentication and project persistence
3. GitHub repository browsing and branch/PR workflow
4. Model provider adapters and resumable agent tasks
5. MCP server registry and permission controls
6. Cloudflare integration
7. WhatsApp and Instagram integrations through official Meta APIs
8. Isolated cloud execution, terminal, tests, and previews
