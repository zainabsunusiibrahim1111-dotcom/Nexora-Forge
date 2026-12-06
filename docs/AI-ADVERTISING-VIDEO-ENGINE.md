# Forge AI Advertising & Video Production Engine

## Product promise

Forge should be an end-to-end AI advertising studio, not a prompt wrapper. Its ambition is to compete with leading creative-generation products, including Higgsfield, through a stronger production workflow: strategy, concepts, repeatable characters, shot generation, editing, brand consistency, variants, review and campaign packaging in one workspace.

This is an ambition and architecture, not a claim that the current repository already has these capabilities. The video-generation runtime is not implemented yet.

## What users can create

- UGC-style product testimonials and demonstrations.
- Founder-led and spokesperson-led ads.
- Product hero films, cinematic commercials and launch videos.
- Short-form vertical ads for TikTok, Instagram Reels, YouTube Shorts and WhatsApp Status.
- Explainers, tutorials, before/after stories and problem-solution ads.
- Motion-graphic ads, kinetic typography, animated posters and logo reveals.
- Multi-scene campaigns, product explainers, seasonal campaigns and retargeting variants.
- Static ad images, carousels, thumbnails, banners and complete campaign asset packs.

## UGC character studio

- Create reusable fictional presenters with a character bible: name, role, age range, styling, wardrobe, voice profile, mannerisms, language/accent direction and visual references.
- Save character identity sheets and approved reference images.
- Reuse a character across scenes and campaigns, with continuity checks for face, hair, clothing, props, lighting and setting.
- Support multiple presenter archetypes and culturally relevant Nigerian/African settings without stereotyping.
- Create scripts, scene lists, shot lists, voice tracks, captions and final edits around the character.
- Support product-in-hand scenes and demonstrations where the generation provider can preserve product fidelity.
- Offer character-lock controls where the selected model supports them; disclose when consistency cannot be guaranteed.

## Consent and authenticity

- Fictional characters must be distinguished from real people.
- Use a real person's likeness or voice only with documented permission from that person or an authorised rights holder.
- Do not create deceptive endorsements, fake customer reviews, fabricated personal experiences or false product demonstrations.
- Provide disclosure labels and export metadata for synthetic spokesperson content where appropriate.
- Do not clone public figures, customers or private individuals without valid consent.
- Never invent product results, testimonials, certifications, prices or health/financial claims.

## Creative director workflow

1. Brief intake: product, audience, geography, objective, offer, proof points, mandatory claims, restrictions, brand assets, platform, aspect ratio, duration, language and CTA.
2. Research and strategy: audience insight, competitor/reference scan, message angle and funnel stage. Distinguish sourced facts from hypotheses.
3. Creative routes: multiple concepts with hook, promise, proof, emotional angle, CTA and visual direction.
4. Script room: hooks, UGC scripts, dialogue, voiceover, captions, on-screen text, scene beats and alternate endings.
5. Pre-production: character, location, wardrobe, props, storyboard, shot list, camera language, lighting, continuity and audio plan.
6. Asset generation: create/import product images, character references, scene images, video clips, voice, music and sound effects using configured providers or local models.
7. Assembly: arrange scenes on a timeline, trim clips, add titles, captions, logo, music, sound design, transitions, overlays and CTA.
8. Creative review: narrative, pacing, brand fit, product accuracy, continuity, legibility, safe areas, audio, captions and platform requirements.
9. Variants: hook/CTA swaps, durations, languages, aspect ratios and audience-specific versions without losing the approved master.
10. Export and learn: render final files, package project data and record performance feedback only when real analytics are connected.

The manager should assign specialist roles such as creative director, performance-ad strategist, UGC scriptwriter, character designer, storyboard artist, cinematographer, motion designer, editor, sound designer, brand guardian and QA reviewer. These are orchestrated tasks, not claims of separate human staff.

## Video engine architecture

### A. Provider-neutral generation gateway

Create server-side adapters for text-to-video, image-to-video, video extension, supported video edits, reference-image conditioning, camera/motion controls, audio/lip-sync where supported, job creation, polling/webhooks, cancellation, output retrieval and provider errors.

Each adapter declares model/version, capabilities, duration limits, aspect ratios, resolution, reference support, queue behaviour, licence/usage restrictions, region availability, quota and cost metadata. Never advertise a capability the connected model does not support.

### B. Open-source and self-hostable model lane

Design an optional local/self-hosted lane for models whose licences permit the intended use. Keep model weights separate from application code and document hardware, VRAM, storage, licence and commercial-use requirements for each model. Open video model families such as Wan, HunyuanVideo and LTX-Video may be evaluated during implementation; do not hard-code availability or assume every checkpoint permits commercial use.

Self-hosted inference can avoid per-generation API credits when the user supplies compatible compute, but it is not free of electricity, GPU rental, storage or maintenance costs. A phone or ordinary Cloudflare Worker cannot run large video diffusion models.

### C. Media orchestration and rendering

- Use a durable job queue and worker processes for long-running generation; do not hold a Cloudflare Worker request open while a video renders.
- Use Cloudflare Queues or another supported queue for dispatch, D1 for job metadata/state, and private R2 buckets for source/output binaries.
- Use a separate GPU worker/provider for model inference.
- Use FFmpeg-based render workers for deterministic editing, transcoding, concatenation, audio mix, subtitles, overlays, crop/scale, thumbnails and final export.
- Keep generation and rendering separate so users can edit timelines even when generation is unavailable.
- Store immutable source assets and version every derived asset and export.
- Support resumable jobs, retries, cancellation, timeouts, failure reasons, progress events and retention rules.

### D. Timeline and editor

The creative workspace should include scene/shot cards and a multi-track timeline; video, image, audio, voiceover, music, SFX, caption, title and overlay tracks; trim, split, reorder, crop, speed, volume, fade, keyframe and transition controls; 9:16, 16:9, 1:1, 4:5 and custom aspect ratios; brand overlays, logo safe zones, subtitle styling and CTA templates; mobile preview proxies; autosave, undo/redo, checkpoints, duplicate-as-variant and export history. Final rendering happens in a media worker.

## Zero-budget operating strategy

Zero-budget is a product constraint, not a promise of unlimited free inference.

1. Ship creative planning, scripts, storyboards, shot lists, character bibles, timeline and FFmpeg assembly first.
2. Use open-source tools/models with compatible licences; make local inference an optional advanced path.
3. Integrate genuinely free provider quotas only when current terms allow it. Display quota and rate limits.
4. Make paid providers opt-in, with a clear cost/quota warning before a job is submitted.
5. Allow users to bring their own API key or connect their own GPU worker. Encrypt credentials and never expose them in the browser.
6. If no generation provider is available, Forge must still create a production-ready ad package and assemble user-uploaded footage/assets.
7. Label each generation mode: Free/local, Free-tier quota, or Paid provider. Never claim unlimited free video or hide compute costs.

## Proposed data model

Adapt these entities to existing migrations:
- creative_projects: owner, title, objective, status, brand_kit_id, brief_json, timestamps.
- creative_characters: project_id, character_bible_json, consent_record_id, reference_asset_ids, version.
- creative_scripts: project_id, character_id, script_json, language, version, approval_state.
- creative_scenes: project_id, script_id, order_index, shot_prompt, camera_json, continuity_json, duration_target.
- creative_jobs: scene_id, provider, model, operation, status, progress, cost_estimate, actual_cost, error_json, external_job_id.
- creative_assets: project_id, asset_type, storage_key, mime_type, metadata_json, source_job_id, version, checksum.
- creative_timelines: project_id, timeline_json, version.
- creative_exports: project_id, timeline_id, storage_key, format, dimensions, duration, render_status.
- creative_reviews: project_id, asset_id, reviewer_role, rubric_json, notes, approval_state.
- creative_approvals: action_type, target_id, approved_by, approved_at, decision, audit_event_id.
- provider_capabilities: provider, model, capability_json, licence_url, pricing/quota metadata, last_verified_at.

Store large files in R2, not D1. Validate ownership and tenant boundaries on every read/write. Never put API keys or sensitive consent documents in ordinary metadata.

## Proposed API surface

- POST /api/creative/projects
- GET /api/creative/projects/:id
- POST /api/creative/projects/:id/brief
- POST /api/creative/projects/:id/concepts
- POST /api/creative/projects/:id/scripts
- POST /api/creative/projects/:id/characters
- POST /api/creative/projects/:id/scenes
- POST /api/creative/scenes/:id/generate
- GET /api/creative/jobs/:id
- POST /api/creative/jobs/:id/cancel
- POST /api/creative/projects/:id/timeline
- POST /api/creative/projects/:id/render
- GET /api/creative/assets/:id
- POST /api/creative/assets/:id/review
- POST /api/creative/exports/:id/approve

Long-running operations return job IDs and progress state. Protect endpoints with authentication, authorisation, rate limits, quotas and audit logs.

## Quality gates

Before export, check product identity/packaging/colours/claims; character continuity; face, hand, text and logo artefacts; script, spelling, subtitles, pronunciation and CTA; fabricated testimonials/results; audio clipping, loudness, sync and caption timing; aspect ratio, resolution, duration, frame rate and safe zones; brand consistency, platform specifications, rights, consent, licence and disclosure.

Automated checks are fallible. Flag uncertain results for human review rather than marking them as passed.

## Delivery roadmap

### Phase 1 — useful at zero budget
Creative project database/API, brief intake, ad strategist, UGC scriptwriter, character bible, storyboard, shot list, R2 uploads, timeline data model, FFmpeg render worker for user-provided media, captions and export presets.

### Phase 2 — generation integrations
Provider gateway, job queue, capability registry, cost/limit UI, one image provider and one video provider, image-to-video/reference workflows, asset review and retries.

### Phase 3 — professional production
Character/reference management, scene continuity tools, timeline editor, keyframes, reusable brand templates, sound design, variants, review/approval and handoff.

### Phase 4 — self-hosted model lane
GPU worker deployment guide, compatible open-weight model adapters, model licence register, performance profiles, queue scheduling and optional user-owned compute.

### Phase 5 — performance creative loop
Authorised ad-platform/analytics connections, creative-level reporting, hook/format insights and recommendations based on measured data. Never fabricate performance or claim creative changes caused sales without evidence.

## Current implementation status

This file is a product and technical specification only. The current Forge repository does not yet have the video-generation runtime, GPU worker, video provider gateway, timeline editor, character generator, R2 asset pipeline or FFmpeg render service. Build incrementally and update status only after code, tests and deployment evidence exist.
