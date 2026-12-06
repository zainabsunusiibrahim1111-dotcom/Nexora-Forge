# Forge Brain Execution Runtime — Deployment

## What is implemented
- D1-backed Brain runs, ordered task records, dependency IDs, event history and checkpoint metadata.
- Explicit approval required before a plan can enter the execution queue.
- Cloudflare Queue consumer invokes the configured model provider for each task, records the output, unlocks dependent tasks, retries failures and updates run status.
- Each specialist job is a model-driven work product. It does not have shell access, repository write access, MCP tool execution or external messaging rights.

## Founder workspace backend

The first persistent founder workspace API is available at `/api/founder/overview`, `/api/founder/workspaces`, `/api/founder/projects` and `/api/founder/tasks`. It stores Nexora, Lissafi, Author & Publishing and Personal workspaces, plus projects and task records in D1. Task status updates use `PATCH /api/founder/tasks/:id`. These endpoints are protected by the single-founder `FORGE_ACCESS_TOKEN`; this is a private single-owner deployment baseline, not multi-user authentication. Do not expose the Worker publicly until stronger identity, token rotation and abuse controls are added. Do not store sensitive personal details in these initial task/project fields.

## Required Cloudflare setup
1. Create a Cloudflare D1 database named nexora-forge.
2. Replace the placeholder database_id in wrangler.toml with the real D1 database ID.
3. Apply migrations:
   ```bash
   npx wrangler d1 migrations apply nexora-forge --remote
   ```
4. Create the Queue:
   ```bash
   npx wrangler queues create nexora-forge-brain
   ```
5. Configure secrets:
   ```bash
   npx wrangler secret put FORGE_ACCESS_TOKEN
   npx wrangler secret put GITHUB_TOKEN
   ```
   Optional paid providers (only if the founder explicitly chooses them):
   ```bash
   npx wrangler secret put OPENAI_API_KEY
   npx wrangler secret put ANTHROPIC_API_KEY
   ```
6. Replace the `ALLOWED_ORIGIN` placeholder in `wrangler.toml` with the exact deployed NEXORA ONE frontend origin (for example, your actual `https://<project>.pages.dev` address). Do not use `*` for production CORS. The placeholder will not allow your deployed app until replaced.
7. Deploy:
   ```bash
   npx wrangler deploy
   ```
8. In Forge Connections, enter the Worker URL and the same FORGE_ACCESS_TOKEN, then test the API.

## Zero-budget mode
- Automatic routing and queued specialist jobs use Workers AI only. If it is unavailable or over quota, the task fails/retries rather than silently switching to a paid provider.
- OpenAI and Anthropic are called only when explicitly selected in a request; adding their secrets alone does not enable automatic paid fallback.
- Workers AI quota and model availability are controlled by Cloudflare and can change.
- OpenAI and Anthropic secrets are optional and may incur charges. Keep them unset to avoid those paid providers.
- GitHub access is separate from model quota. GitHub does not provide free AI tokens.

## Forge cloud workspace runner
- The GitHub Coding Agent includes an ephemeral GitHub-hosted Linux runner through `.github/workflows/forge-workspace.yml`.
- The UI offers fixed presets only: build, test, lint, dependency audit and Worker syntax check. Arbitrary shell input is intentionally disabled.
- Every run requires an explicit confirmation, checks out the selected branch with `persist-credentials: false`, receives read-only `contents` permission, has a 10-minute timeout, and receives no deployment secrets.
- The Worker dispatches the workflow and polls its run/job status. Full logs open in GitHub Actions.
- Configure the GitHub App installation/token used as `GITHUB_TOKEN` with **Actions: read and write** and **Contents: read** for runner dispatch/status. Existing Forge file-edit features need the appropriate Contents write permission too. Keep access limited to this repository.
- GitHub-hosted runner availability and included minutes depend on the GitHub plan and usage limits. This is a disposable job runner, not a persistent interactive SSH terminal, and it cannot safely host long-running dev servers or live browser previews.

## Production blockers / next engineering layers
- Add richer GitHub diff/branch/commit review, workflow log streaming and per-action approval for additional repository operations.
- Implement MCP protocol clients with server/tool allowlists and permission prompts.
- Add per-user authentication, secret encryption/rotation, rate limits, abuse controls and tenant isolation before exposing the service publicly.
- Configure monitoring, alerting, backups, queue dead-letter handling and recovery runbooks.
- Voice input/output currently uses browser speech APIs; see VOICE-CONTROL.md.
