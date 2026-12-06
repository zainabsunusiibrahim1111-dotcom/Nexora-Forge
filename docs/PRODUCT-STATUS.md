# NEXORA FORGE product status

## Product direction now defined
- Personal Manager: user-controlled personal context, separate business workspaces, daily briefings, time-block planning, goals, routines and permissioned integrations (docs/PERSONAL-MANAGER.md).
- Publishing House & Editorial Department: developmental editing, line editing, copyediting, proofreading, continuity and production QA (docs/PUBLISHING-EDITORIAL-HOUSE.md).
- Book Cover & Publishing Art Studio: art direction, original artwork, typography/layout, full-wrap cover production and print QA (docs/BOOK-COVER-STUDIO.md).
- Professional Marketing Department and Financial Strategy Department.
- Forge Brain: founder brief intake, specialist planning, durable D1 task graph, approval-gated Cloudflare Queue dispatch, sequential specialist model jobs, dependency unlocking, retry handling, event history and result/checkpoint storage. Specialist jobs generate work products but do not yet operate shell, GitHub writes or MCP tools.
- Creative Studio and AI Advertising & Video Production Engine: image/video generation, UGC character continuity, scripts, storyboards, timeline editing, rendering and QA.
- Writer Studio: author/editor workflow, typewriter editing, manuscript structure, style/canon memory and publishing exports.
- Voice & Audiobook Studio: natural TTS, fictional voices, narration, chapter production and audiobook mastering.
- Website Connect: authorised website/CMS/repository connections, site understanding, draft-first publishing and rollback.

## Newly specified departments (not yet integrated runtimes)

- Professional Copywriting Studio implemented initial UI; saved brand voice profiles, revision history and publishing connectors remain future work.
- Amazon KDP Desk implemented initial UI; cloud title library, actual manuscript/cover file validation, live policy verification and KDP account integration remain future work.
- Professional Copywriting Studio: specialist copy roles, separate brand voices, platform-native writing, quality checks and factual-claims safeguards (docs/COPYWRITING-STUDIO.md).
- Social & Communications Command: initial interactive interface for content drafts, reply assistance, receptionist call-flow scripts and local lead management; official integrations and unified inbox remain future work.
- Amazon KDP Publishing Desk: title records, policy-aware preflight, AI disclosure checks, metadata, manuscript/cover QA and launch workflow (docs/KDP-PUBLISHING-DESK.md).

## NEXORA ONE founder dashboard
- Reframed the application as NEXORA ONE, the founder command centre, with NEXORA FORGE retained as its coding and execution department.
- Added Business HQ workspaces for Nexora, Lissafi and Author & Publishing; added Nexora AI and Marketing entry points that route to existing planning and copywriting tools.
- Renamed the developer workspace navigation entry and fixed its render route so the existing development environment remains accessible.
- These sections are navigation and founder-workspace UI. They do not create live external integrations, financial records, cloud sync or a production deployment.

## Non-coder usability update
- Added a plain-language Home screen as the default entry point, with everyday request intake, simple help modes, guided setup steps, clear connection status and shortcuts to common departments. This is a UI improvement only; it does not provision or deploy the cloud runtime.

## Implemented in this foundation
- Premium dark workspace shell and responsive navigation.
- Ask / Build / Debug / Autonomous task modes (UI).
- Cloudflare Worker API with Workers AI/OpenAI/Anthropic adapters.
- D1 persistence for tasks, MCP registry, audit events, learning sources, reusable skills and Forge Brain runs/task graphs/events. Cloudflare Queue consumer is configured for specialist model jobs.
- GitHub repository listing, branches, recursive file tree, file reads/writes and pull requests. New approval-gated GitHub Coding Agent can read up to eight user-selected text files, generate complete-file proposals, validate base blob SHAs and commit approved changes to a new branch. An approved one-shot command runner can dispatch jobs to ephemeral GitHub-hosted Ubuntu runners, report job status and link to logs; it is not a persistent terminal.
- Visual Learning & Skill Studio with user-provided transcripts/notes, skill generation and activation.
- Copywriting Studio implemented interface: brand/voice brief, format and audience controls, factual-proof guardrails, AI draft generation and copy-to-clipboard.
- Amazon KDP Desk implemented interface: book metadata intake, author-confirmed preflight checklist, AI-assisted review and links to official KDP help pages. It does not connect to the KDP account or inspect uploaded files.
- Writer Studio initial interface: browser-local autosave, typewriter focus scrolling, word/character/paragraph counts, font controls, AI suggestions and TXT/Markdown export.
- Personal Manager initial interface: editable profile, local personal context, separate editable business workspaces, manual task list and daily brief generation through existing chat endpoint. Seeded business workspaces: Nexora and Lissafi.
- Publishing House initial interface: book intake and AI-generated concept-level editorial assessment.
- Cover Studio initial interface: cover design brief and AI-generated written art directions.
- Voice & Audiobook Studio navigation/interface shell and documented production workflow.
- Website Connect navigation/interface shell and documented integration plan.

## Not yet implemented / requires credentials or additional infrastructure
- Personal Manager: authenticated encrypted cloud memory, cross-device sync, memory source/confidence controls, scheduled briefings, calendar/email/task connectors, notifications and persistent automation.
- Publishing House: full manuscript import, tracked changes, chapter-aware continuity engine, source-backed fact checking, proofing and production QA.
- Cover Studio: image-generation provider, editable typography/layout canvas, character/series asset continuity, spine calculator, printer templates and print-ready PDF/TIFF export.
- Writer: cloud sync, chapter/outline/character/research tools, version history, robust import and DOCX/EPUB/PDF exports.
- Voice: TTS provider adapters, voice catalogue, speech generation, audio editor, consent workflow, audiobook queue, mastering and exports.
- Website: domain verification, crawler, GitHub site manager, Cloudflare OAuth/API, WordPress and CMS connectors, preview/publish/rollback.
- Creative Studio runtime: image/video providers, asset library, R2 pipeline, GPU workers, generation queue, timeline editor and FFmpeg rendering.
- Marketing execution and finance analysis runtimes.
- Isolated terminal/workspace, live event streaming, safe GitHub code-writing agent, MCP tool execution, durable cross-device founder memory, calendar integrations, and automated checkpoint recovery.
- Full YouTube OAuth/caption retrieval and video/frame analysis; Meta OAuth and authorised Instagram media import.
- Interactive persistent terminal/SSH, long-running processes, browser preview, multi-step tool-calling autonomous repo edits and MCP protocol execution remain future milestones. The first cloud execution milestone uses one-shot GitHub-hosted runners for approved commands, with a 10-minute limit and read-only repository permissions.
- Full MCP protocol discovery and tool execution.
- Social & Communications: OAuth, live inboxes, publishing/scheduling, analytics, WhatsApp webhooks, TikTok posting, telephony and cross-device cloud persistence.
- End-to-end security tests and production deployment.

## Privacy, safety and cost

Personal and business memory must be user-controlled, inspectable, correctable, exportable and deletable. Never silently ingest private sources or infer sensitive facts. Keep personal and business data separated. Require explicit approval for external actions.

A free-first architecture can use local/open models and free quotas where available, but does not guarantee unlimited free cloud inference. Video, high-quality speech and image generation require suitable compute. Paid providers must be opt-in and clearly priced. Never claim an action succeeded unless the connected service confirms it.

- Voice controls: push-to-talk dictation in the main coding workspace and Forge Brain, plus browser speech playback for Brain reports. Browser/OS speech support varies; no custom TTS or streaming voice service is connected.
- Deployment requires a real D1 database ID, Queue creation, Worker secrets, exact frontend CORS origin, Worker deployment and frontend Worker URL/token configuration. See `docs/EXECUTION-RUNTIME-SETUP.md` and `docs/VOICE-CONTROL.md`.
