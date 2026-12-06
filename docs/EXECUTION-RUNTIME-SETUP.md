# Forge Brain Execution Runtime — Deployment

## What is implemented
- D1-backed Brain runs, ordered task records, dependency IDs, event history and checkpoint metadata.
- Explicit approval required before a plan can enter the execution queue.
- Cloudflare Queue consumer invokes the configured model provider for each task, records the output, unlocks dependent tasks, retries failures and updates run status.
- Each specialist job is a model-driven work product. It does not have shell access, repository write access, MCP tool execution or external messaging rights.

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
6. Configure ALLOWED_ORIGIN to the exact deployed Forge frontend origin. Do not leave wildcard CORS for a production deployment.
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

## Production blockers / next engineering layers
- Add a dedicated isolated workspace/terminal provider before claiming code execution.
- Add safe GitHub diff/branch/commit tools with per-action approval and scoped GitHub permissions.
- Implement MCP protocol clients with server/tool allowlists and permission prompts.
- Add per-user authentication, secret encryption/rotation, rate limits, abuse controls and tenant isolation before exposing the service publicly.
- Configure monitoring, alerting, backups, queue dead-letter handling and recovery runbooks.
- Voice input/output currently uses browser speech APIs; see VOICE-CONTROL.md.
