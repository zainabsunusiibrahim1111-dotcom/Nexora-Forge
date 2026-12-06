# Social & Communications Command

## Mission
A unified command centre for Instagram, TikTok, WhatsApp Business and business calling. It combines content planning, inbox triage, customer support, lead follow-up and communication analytics while keeping account owners in control.

## Channels and realistic API scope

### Instagram
Use Meta's official Instagram Platform for eligible professional accounts and approved permissions. Depending on the API product and account setup, supported features may include publishing eligible media, reading/managing comments and handling messaging. Do not promise personal-account inbox access or every consumer-app feature.

### TikTok
Use TikTok's official developer products and Content Posting API where the app, user and content meet current eligibility, audit and permission requirements. Drafting, scheduling and analytics must respect API scope. Do not automate browser logins or scrape accounts as a workaround.

### WhatsApp
Use the WhatsApp Business Platform / Cloud API for opted-in business conversations, templates, webhooks and approved customer-service workflows. Respect current messaging windows, template requirements, opt-in, quality limits and any applicable charges. A personal WhatsApp account is not an unrestricted automation endpoint.

### Calls
Calling is a separate telephony integration, not a feature automatically granted by Instagram/TikTok/WhatsApp. Design a provider adapter for a lawful business phone system/VoIP provider. Inbound calls may be answered by an AI receptionist; outbound calls require explicit business purpose, lawful basis/consent where required, caller identification and opt-out handling. Recording/transcription requires clear notice and compliance with applicable law.

## Command-centre modules
- Unified inbox with channel, account, customer, conversation and consent context.
- Social calendar with draft, review, approved, scheduled, published and failed states.
- Content planner: campaign, platform, format, creative asset, caption, CTA and target date.
- Reply assistant with suggested responses, customer history and escalation rules.
- Lead/customer CRM with source, status, owner, next action and contact preferences.
- Comment moderation queues; hide/delete/block actions require permissions and configurable approval.
- AI receptionist: intent detection, FAQs, business hours, booking/lead capture, transfer to a human and call summary.
- Analytics: reach, views, watch time, engagement, replies, leads and conversions only where the connected API exposes them.
- Audit log showing who/what drafted, approved, sent, published or changed each item.

## Autonomy and approvals
- Draft: Forge can create copy and assets.
- Review: user or delegated team member approves.
- Scheduled: send/publish only after explicit approval and confirmed API support.
- Autonomous: limited to user-configured low-risk tasks such as labelling or drafting. Never silently spend ad budget, send bulk messages, call prospects, delete content, block users or make public claims.

## Security and compliance
OAuth per channel/account; least-privilege scopes; encrypted tokens; webhook signature verification; tenant separation; rate limiting; idempotency; retention controls; export/delete tools; role-based access; audit trails. Never ask users to paste passwords, OTPs or session cookies.

## Implementation status
Specification only. Current Forge navigation has placeholder WhatsApp and Instagram connection labels; there is no live social publishing, inbox, TikTok, WhatsApp API or calling provider connected.
