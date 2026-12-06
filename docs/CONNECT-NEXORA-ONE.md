# Connect and deploy NEXORA ONE

NEXORA ONE is an installable Progressive Web App (PWA). Its frontend runs on Cloudflare Pages; its private API runs on the existing Cloudflare Worker named `nexora-forge`; D1 stores founder and agent records; Workers AI is the free-first model route; GitHub provides repository access and approved coding changes.

## 1. Add GitHub deployment credentials

In this repository, open **Settings → Secrets and variables → Actions → New repository secret**.

Add:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The Cloudflare API token must be scoped to your Cloudflare account and permitted to deploy Workers and Pages. Add D1 and Queues edit permissions if you later manage those resources through Wrangler.

## 2. Configure the existing Cloudflare Worker

Open **Cloudflare Dashboard → Workers & Pages → nexora-forge → Settings → Bindings**.

Confirm:
- D1 binding variable name: `DB`; database: `nexora-forge`; database ID: `daa3f0fc-ac8a-43b2-a6fe-41459a31ffcb`.
- Workers AI binding variable name: `AI`.
- Queue producer variable name: `BRAIN_QUEUE`; queue: `nexora-forge-brain`.

Create the queue named `nexora-forge-brain` under **Workers & Pages → Queues** if it does not exist. The Worker configuration includes a consumer for it.

Under **Settings → Variables and Secrets**, add these Worker secrets:
- `FORGE_ACCESS_TOKEN`: a long, unique random secret. This is the private key the app asks you to paste into Connections.
- `GITHUB_TOKEN`: a fine-grained GitHub token restricted to this repository. Grant Metadata read, Contents read/write, and Actions read/write for the current coding-agent and cloud-runner features.

The D1 database ID and the Worker access token are different credentials. Never paste either secret into chat or source code.

## 3. Deploy the API Worker

After saving the two GitHub Actions secrets, open **Actions → Deploy NEXORA ONE API → Run workflow** and run it from `feat/visual-skill-studio`.

This deploys to the Worker name in `wrangler.toml` (`nexora-forge`). It does not merge the pull request.

## 4. Deploy the installable app

Open **Actions → Deploy NEXORA ONE PWA → Run workflow** and run it from `feat/visual-skill-studio`.

The workflow builds the Vite app and uploads `dist` to the existing Cloudflare Pages project `nexora-one`. The deployment result provides the app URL.

On iPhone, open that URL in Safari, choose **Share → Add to Home Screen**, then launch NEXORA ONE from its new home-screen icon.

## 5. Connect the app

In NEXORA ONE, open **Connections**:
1. Confirm the prefilled Worker URL matches the URL shown in Cloudflare.
2. Paste the exact `FORGE_ACCESS_TOKEN` Worker secret.
3. Tap **Test API connection**.

The app remembers the Worker URL on this device and keeps the token only for the current browser session.

## Diagnostics

- Worker: API health check responds.
- D1: Worker has a working database binding.
- Workers AI: model binding exists; actual calls still depend on model availability and quota.
- GitHub: server-side token exists; repository permissions are verified when a GitHub operation runs.
- Brain queue: producer binding exists; queue processing also requires the queue and consumer to be deployed.

## Security and cost

- Never put Cloudflare or GitHub secrets in frontend code, commits, screenshots or chat.
- Protected API routes require the private bearer token over HTTPS.
- CORS currently allows the Pages app to connect while its final hostname is being established. Once the Pages hostname is known, narrow `ALLOWED_ORIGIN` to that exact origin.
- Workers AI is the default free-first route. OpenAI and Anthropic require separate server-side keys and explicit provider selection. Cloudflare, GitHub Actions and model providers have quotas and may charge outside free allowances.
- Both deployment workflows are manual. They do not merge the PR or deploy automatically on every commit.
