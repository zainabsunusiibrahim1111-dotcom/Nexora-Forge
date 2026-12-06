# Integrations and API contracts

All protected endpoints require `Authorization: Bearer <FORGE_ACCESS_TOKEN>`. The frontend prototype accepts the Worker URL and token in Connections; the token remains in component memory and is not persisted. This is for a private prototype only. Before public use, implement OAuth/session auth and tenant authorization.

## GitHub

Configure a fine-grained GitHub token as the Worker secret `GITHUB_TOKEN`. Grant only the repositories and permissions required. Repository listing requires metadata read. Branch/file/PR writes require the matching contents and pull request permissions.

- `GET /api/github/repos`
- `GET /api/github/branches?repo=owner/name`
- `GET /api/github/tree?repo=owner/name&branch=main`
- `GET /api/github/file?repo=owner/name&path=src/App.jsx&ref=main`
- `POST /api/github/branches` body: `{ "approved":true, "repo":"owner/name", "name":"feature/name", "base":"main" }`
- `PUT /api/github/file` body: `{ "approved":true, "repo":"owner/name", "path":"file", "content":"...", "branch":"feature/name", "message":"..." }`; include `sha` to update an existing file.
- `POST /api/github/pulls` body: `{ "approved":true, "repo":"owner/name", "title":"...", "head":"feature/name", "base":"main", "body":"..." }`

Write operations require `approved:true` and are recorded in the audit table. Do not send this flag from an autonomous agent without a human approval interaction in the product.

## Models

Set optional Worker secrets `OPENAI_API_KEY` and `ANTHROPIC_API_KEY`. Workers AI uses the `AI` binding. Provider selection can be `auto`, `workers-ai`, `openai`, or `anthropic`. Automatic selection attempts configured providers in the current adapter order and falls back on request errors.

## MCP

`POST /api/mcp/servers` registers an HTTPS MCP endpoint with its allowed-tools list. Registration is disabled by default. Protocol discovery, OAuth, tool invocation, per-tool approval and sandboxing are not implemented yet; do not treat registration as an active connection.

## WhatsApp and Instagram

These integrations must use Meta's official business APIs, verified app configuration, approved permissions and webhooks. They are not implemented in this branch. Do not use unofficial session-cookie automation.
