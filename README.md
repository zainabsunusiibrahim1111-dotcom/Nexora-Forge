# NEXORA FORGE

NEXORA FORGE is a cloud-first, free-first AI workspace combining software engineering, personal management, creative production and publishing.

## What's in this branch

- Responsive dark workspace shell with Ask, Build, Debug and Autonomous task modes.
- Cloudflare Worker API with Workers AI, OpenAI and Anthropic model adapters.
- GitHub repository, branch, file and pull request foundation with approval gates.
- Visual Learning & Skill Studio for user-provided transcripts and notes.
- Professional Copywriting Studio with separate brand voice briefs, platform formats, copy generation and draft review.\n- Amazon KDP Publishing Desk with book preflight intake, author-confirmed checklist, AI-assisted review and official policy links.\n- Social & Communications Command with AI-assisted content drafts, reply suggestions, receptionist call-flow scripts and a local lead register.\n- Writer Studio with manuscript editor, local autosave, typewriter focus mode, counts, AI suggestions and TXT/Markdown export.
- Personal Manager with editable personal profile, separate business workspaces, manual daily task planner and AI-generated daily brief from user-provided context.
- Publishing House editorial intake and professional editorial assessment workflow.
- Cover Studio design brief and art-direction workflow.
- Voice & Audiobook Studio interface and production workflow.
- Website Connect interface for GitHub, Cloudflare Pages, WordPress, Shopify/Webflow and public read-only website workflows.

## Product specifications

- [Personal Manager](docs/PERSONAL-MANAGER.md)
- [Publishing House & Editorial Department](docs/PUBLISHING-EDITORIAL-HOUSE.md)
- [Book Cover & Publishing Art Studio](docs/BOOK-COVER-STUDIO.md)
- [AI Advertising & Video Production Engine](docs/AI-ADVERTISING-VIDEO-ENGINE.md)
- [Writer Studio](docs/WRITER-STUDIO.md)
- [Voice & Audiobook Studio](docs/VOICE-AUDIOBOOK-STUDIO.md)
- [Website Connect](docs/WEBSITE-CONNECT.md)
- [Manager Brain](docs/MANAGER-BRAIN.md)
- [Creative Studio](docs/CREATIVE-STUDIO.md)
- [Marketing Department](docs/MARKETING-DEPARTMENT.md)
- [Financial Strategy Department](docs/FINANCIAL-STRATEGY-DEPARTMENT.md)

## Additional departments\n
- [Professional Copywriting Studio](docs/COPYWRITING-STUDIO.md)\n- [Amazon KDP Publishing Desk](docs/KDP-PUBLISHING-DESK.md)
- [Social & Communications Command](docs/SOCIAL-COMMUNICATIONS-COMMAND.md)
- [Amazon KDP Publishing Desk](docs/KDP-PUBLISHING-DESK.md)
\n## Run locally

```bash
npm install
npm run dev
npm run dev:worker
```

## Deploy

See docs/DEPLOYMENT.md. Create a Cloudflare D1 database, replace the placeholder database ID in wrangler.toml, apply migrations and configure Worker secrets before API features can run.

## Important limitations

Copywriting Studio and KDP Desk are initial interfaces that call the configured model provider. Copy drafts are not published. KDP book details/checklist currently live only in component state; no cloud title library, file upload inspection, KDP account connection or automated submission exists. The KDP review is advisory and must be checked against current official Amazon guidance.\n\nPersonal Manager data currently saves in this browser only. Cross-device memory, scheduled briefings, calendar/email integrations and secure cloud profile storage are not connected. AI daily briefs require a configured model provider and use only context the user supplies in this prototype. No calendar events are created.

Writer Studio is an initial browser-local editor. Cloud sync, advanced publishing exports and full manuscript management remain future work. Publishing House and Cover Studio currently create written assessments/art directions; no full image-generation, typography/layout or print-ready cover pipeline is connected. Voice generation and audiobook rendering are not connected. Website OAuth/CMS publishing is not connected. Video generation requires suitable inference compute; application code alone cannot make GPU inference free.

This is not yet a Fable-equivalent autonomous coding agent. Terminal execution, isolated workspaces, full MCP execution, production deployment and several external integrations still need secure services and credentials. Never execute untrusted repository code inside the Worker.

Keep paid provider secrets unset unless you explicitly accept their costs. Free-tier quotas change. GitHub access does not provide model tokens.
