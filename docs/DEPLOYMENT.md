# Deploying NEXORA FORGE

## Architecture

- **Frontend:** React + Vite, deployable to Cloudflare Pages.
- **API:** Cloudflare Worker in `worker/index.js`.
- **Persistence:** Cloudflare D1 for task records, MCP server registry and audit events.
- **Model adapters:** Cloudflare Workers AI binding, OpenAI and Anthropic server-side adapters. Automatic routing tries configured providers in order.
- **Source control:** GitHub API through a server-side token.
- **Execution:** Not enabled yet. Never execute repository code inside the API Worker. Add an isolated container runtime (for example a separately managed sandbox service) before terminal, package installation, tests or autonomous file changes.

## Create resources

1. Create a Cloudflare D1 database named `nexora-forge`.
2. Replace `REPLACE_WITH_D1_DATABASE_ID` in `wrangler.toml` with its ID.
3. Apply schema: `npx wrangler d1 migrations apply nexora-forge --remote`.
4. Set secrets on the Worker:
   - `FORGE_ACCESS_TOKEN` — long random bearer token for the API.
   - `GITHUB_TOKEN` — fine-grained token scoped only to the repositories Forge should access; start read-only.
   - Optional `OPENAI_API_KEY` and `ANTHROPIC_API_KEY`.
5. Deploy: `npx wrangler deploy`.
6. Deploy the Vite frontend to Cloudflare Pages and set `VITE_FORGE_API_URL` and `VITE_FORGE_ACCESS_TOKEN` only for a private prototype. For production, replace browser-held bearer access with user authentication and short-lived sessions. Never put provider or GitHub tokens in Vite variables.

## Free-first setup

Workers AI, Workers and D1 have plan-specific quotas and limits. Confirm current Cloudflare plan limits before launch. OpenAI and Anthropic requests can incur charges. Keep those secrets unset until explicitly approved. A GitHub token provides repository access, not model tokens.

## Current API

- `GET /api/health` public health check
- `GET /api/providers` configured providers
- `POST /api/chat` model request; body: `{ "provider":"auto", "messages":[{"role":"user","content":"..."}] }`
- `GET|POST /api/tasks` persistent task records
- `GET|DELETE /api/tasks/:id`
- `GET|POST /api/mcp/servers` register disabled MCP endpoints and permissions
- `GET /api/github/repos` list repositories accessible to the configured token
- `GET /api/audit` recent audit events

All API routes except health require `Authorization: Bearer <FORGE_ACCESS_TOKEN>`.

## Security checklist before real customers

- Add real user authentication, tenant isolation and per-user authorization.
- Store secrets in Worker secrets or an encrypted vault; never in D1 plaintext or browser storage.
- Restrict CORS to the exact production origin.
- Add rate limits, request size limits and billing/usage controls.
- Implement GitHub App installation flow and per-repository scopes.
- Implement MCP protocol negotiation and per-tool approval before enabling calls.
- Add human approval gates for deploys, outbound messages, destructive operations and production writes.
- Use an isolated, disposable execution sandbox with network and resource limits.
- Add backups, observability and automated tests.
