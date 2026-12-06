# Social & Communications Command

## Mission
A unified command centre for Instagram, TikTok, WhatsApp Business and business calling. It combines content planning, inbox reply assistance, lead follow-up and AI receptionist design while keeping account owners in control.

## Current implementation
The Social & Communications screen includes:
- Channel selector for Instagram, TikTok, WhatsApp and Calls.
- AI-assisted content draft generation for selected brand, channel, format and objective.
- Browser-session draft saving with a review stage label.
- Customer reply suggestions from user-pasted conversation context.
- AI receptionist call-flow script drafting with human handoff and disclosure reminders.
- Manual lead register with a user confirmation that they have permission or another appropriate lawful basis to retain the contact.
- Draft-first safety messaging: nothing is sent, published or called from this interface.

Drafts and leads persist in browser localStorage on the same device/browser, including across reloads. They are not encrypted cloud records and are not shared across devices; clearing browser data removes them. The screen calls the configured Forge `/api/chat` endpoint for AI assistance.

## Channels and realistic API scope

### Instagram
Use Meta's official Instagram Platform for eligible professional accounts and approved permissions. Depending on the API product and account setup, supported features may include publishing eligible media, reading/managing comments and handling messaging. Do not promise personal-account inbox access or every consumer-app feature.

### TikTok
Use TikTok's official developer products and Content Posting API where the app, user and content meet current eligibility, audit and permission requirements. Drafting, scheduling and analytics must respect API scope. Do not automate browser logins or scrape accounts as a workaround.

### WhatsApp
Use the WhatsApp Business Platform / Cloud API for opted-in business conversations, templates, webhooks and approved customer-service workflows. Respect current messaging windows, template requirements, opt-in, quality limits and any applicable charges. A personal WhatsApp account is not an unrestricted automation endpoint.

### Calls
Calling is a separate telephony integration, not a feature automatically granted by Instagram/TikTok/WhatsApp. Design a provider adapter for a lawful business phone system/VoIP provider. Inbound calls may be answered by an AI receptionist; outbound calls require explicit business purpose, lawful basis/consent where required, caller identification and opt-out handling. Recording/transcription requires clear notice and compliance with applicable law.

## Planned command-centre modules
- Unified inbox with channel, account, customer, conversation and consent context.
- Social calendar with draft, review, approved, scheduled, published and failed states.
- Official account OAuth connections, scoped permissions and webhook processing.
- Content planner with campaign, platform, format, creative asset, caption, CTA and target date.
- Reply assistant with customer history, escalation rules and human approval.
- Cloud CRM with source, status, owner, next action and contact preferences.
- Comment moderation queues; hide/delete/block actions require permissions and configurable approval.
- AI receptionist integration for FAQs, business hours, booking/lead capture, transfer to a human and call summary.
- Analytics: reach, views, watch time, engagement, replies, leads and conversions only where the connected API exposes them.
- Audit log showing who/what drafted, approved, sent, published or changed each item.

## Autonomy and approvals
- Draft: Forge can create copy and scripts.
- Review: user or delegated team member approves.
- Scheduled: send/publish only after explicit approval and confirmed API support.
- Autonomous: limited to user-configured low-risk tasks such as labelling or drafting. Never silently spend ad budget, send bulk messages, call prospects, delete content, block users or make public claims.

## Security and compliance
OAuth per channel/account; least-privilege scopes; encrypted tokens; webhook signature verification; tenant separation; rate limiting; idempotency; retention controls; export/delete tools; role-based access; audit trails. Never ask users to paste passwords, OTPs or session cookies.

## Not yet connected
There is no live social publishing, scheduling, unified inbox, Instagram/TikTok/WhatsApp OAuth, WhatsApp webhook, platform analytics sync, telephony provider, live AI calling, call recording or transcription. These require approved platform access, server-side credentials, a persistent database and in some cases paid third-party services. Do not claim these features are operational until end-to-end tests pass.
