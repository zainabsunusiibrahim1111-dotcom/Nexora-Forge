# NEXORA ONE — Cloudflare Pages deployment

## Recommended deployment from GitHub

This repository contains the full React/Vite application and its existing Forge departments.

1. Open Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Select `Nexora-Forge` and branch `feat/visual-skill-studio` for this preview.
3. Set the build command to `npm run build`.
4. Set the build output directory to `dist`.
5. Leave the root directory blank.
6. Deploy. Cloudflare will rebuild the app whenever the selected branch receives updates.

For the production site, use the reviewed and approved production branch after merging the pull request. Do not deploy the feature branch as the permanent production branch unless you intend to use it as a preview.

## Install on a phone

- **iPhone:** open the deployed HTTPS site in Safari → Share → Add to Home Screen → Add.
- **Android:** open the HTTPS site in Chrome → menu → Install app / Add to Home screen.

The app manifest, standalone display setting, service worker and offline app-shell fallback are included. The first visit must be online so the app can load and cache its shell.

## Important current limitations

- This package is the installable frontend. The Forge Worker API, D1 database, Queue, secrets and GitHub permissions are separate services and still need their own provisioning and configuration.
- Cloudflare Pages deployment does not automatically configure the Forge Worker or connect Instagram, WhatsApp, KDP, GitHub or model-provider accounts.
- Some screens store draft information in this browser only. Do not use this as a secure multi-device record system until cloud authentication and data storage are configured.
- The dashboard uses verified/local state where possible; it does not invent sales, revenue, completed-task or integration metrics.
