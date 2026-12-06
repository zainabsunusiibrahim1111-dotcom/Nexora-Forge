# NEXORA FORGE product status

## Product direction now defined
- Professional Marketing Department: strategy, research, positioning, content, growth, performance marketing, SEO and measurement (docs/MARKETING-DEPARTMENT.md).
- Financial Strategy Department: SME finance, budgeting, cash-flow, forecasting, reconciliations, risk analysis and investment education (docs/FINANCIAL-STRATEGY-DEPARTMENT.md).
- Manager Brain: project leadership loop, specialist roles, persistent checkpoints, decision log and approval boundaries (docs/MANAGER-BRAIN.md).
- Creative Studio and AI Advertising & Video Production Engine: image/video generation, UGC character continuity, scripts, storyboards, timeline editing, rendering and creative QA (docs/CREATIVE-STUDIO.md; docs/AI-ADVERTISING-VIDEO-ENGINE.md).
- Writer Studio: professional author/editor workflow, typewriter-accurate editing, manuscript structure, style/canon memory and publishing exports (docs/WRITER-STUDIO.md).
- Voice & Audiobook Studio: natural TTS, fictional voices, narration, chapter production and audiobook mastering (docs/VOICE-AUDIOBOOK-STUDIO.md).
- Website Connect: authorised website/CMS/repository connections, site understanding, draft-first publishing and rollback (docs/WEBSITE-CONNECT.md).

## Implemented in this foundation
- Premium dark workspace shell and responsive navigation.
- Ask / Build / Debug / Autonomous task modes (UI).
- Cloudflare Worker API with health check and Workers AI/OpenAI/Anthropic adapters.
- D1 persistence for tasks, MCP registry, audit events, learning sources and reusable skills.
- GitHub repository listing, branches, recursive file tree, file reads/writes and pull requests.
- Disabled-by-default MCP endpoint registration.
- Visual Learning & Skill Studio with user-provided transcripts/notes, skill generation and activation.
- Writer Studio initial interface: dedicated manuscript editor, local browser autosave, typewriter focus-line scrolling, word/character/paragraph counts, font controls, AI suggestion panel using existing chat endpoint, and TXT/Markdown export.
- Voice & Audiobook Studio navigation/interface shell and documented production workflow.
- Website Connect navigation/interface shell and documented integration plan.

## Not yet implemented / requires credentials or additional infrastructure
- User sign-in, tenant isolation and production session management.
- Writer: authenticated cloud sync, chapter/outline/character/research tools, version history, robust import, DOCX/EPUB/PDF exports and full manuscript context retrieval.
- Voice: TTS provider adapters, voice catalogue, speech generation, audio preview/editor, consent workflow, audiobook queue, mastering and exports.
- Website: domain verification, read-only crawler, GitHub site manager UI, Cloudflare OAuth/API, WordPress and other CMS connectors, preview/publish/rollback.
- Creative Studio runtime: connected image/video providers, asset library/versioning, R2 upload pipeline, GPU workers, generation queue, timeline editor and FFmpeg rendering.
- Marketing execution and finance analysis runtimes.
- Manager orchestration runtime and specialist-agent delegation.
- Full YouTube OAuth/caption retrieval and video/frame analysis; Meta OAuth and authorised Instagram media import.
- Isolated terminal/container execution, package installs, tests, browser preview and autonomous repo edits.
- Full MCP protocol discovery and tool execution.
- WhatsApp/Instagram messaging via approved Meta business integrations.
- End-to-end security tests and production deployment.

## Cost and capability truth

A free-first architecture can offer local/open-source models and free provider quotas where available, but does not guarantee unlimited free cloud inference. Neural video and high-quality speech require compute. Paid providers must be opt-in and clearly priced. Open model licences and commercial rights must be checked per model/version. Never claim a generation or publishing action succeeded unless the service actually completed it.
