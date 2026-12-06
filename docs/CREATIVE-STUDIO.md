# Forge Creative Studio

## Product intent

Forge includes a professional creative department for image generation, graphic design, brand design, art direction, motion design and video production. It should create real assets where connected tools support them, not merely write prompts.

## Creative workflow

1. Intake the brief, audience, platform, format, brand assets, copy, product facts, references, deliverables and deadline.
2. Research references and build a moodboard; label inspiration separately from source assets.
3. Propose a creative direction with rationale, palette, typography, composition, art direction and motion language.
4. Produce concepts and variants.
5. Review against the brief, brand system, legibility, platform specifications and factual accuracy.
6. Refine and prepare production exports with correct dimensions, formats, naming and safe areas.
7. Package editable/source files where supported, plus previews and a clear handoff.

## Graphic design capabilities

- Brand strategy, logos, identity systems and brand guidelines.
- Social media campaigns, carousels, posters, flyers and presentation design.
- Product advertising, packaging concepts, editorial layouts and book covers.
- Typography, grid systems, art direction, retouching and image compositing.
- Infographics, diagrams, thumbnails and campaign adaptations.
- Export presets for print and digital, including bleed/safe-area checks when relevant.

## Image generation

Use a provider adapter layer rather than binding Forge to one image model. Each adapter declares:
- supported generation/editing modes
- reference-image support
- aspect ratios, sizes and output formats
- transparency and inpainting capabilities
- safety constraints, rate limits, cost/quota metadata
- job polling/webhook behaviour and asset retrieval

The interface should support text-to-image, image editing, reference-guided generation, variations, background removal where supported, and transparent outputs where supported. Store source prompts, model/provider, settings, reference IDs, timestamps and generated asset versions.

Never promise a free or unlimited image model. Show provider availability, estimated usage where supplied, and fallback options. Do not silently switch to a paid provider.

## Motion and video capabilities

- Creative concept, script, storyboard and shot list.
- Motion identity, kinetic typography, logo animation and transitions.
- Product films, social ads, explainers, reels and short-form campaigns.
- Timeline with scenes, durations, layers, keyframes, easing, audio and captions.
- Video generation and editing through connected providers; compositing and export through a media-rendering service.
- Preview, revision notes, version history and final delivery package.

A prompt or storyboard is not a rendered video. Clearly distinguish generated assets, editable timelines, rendered exports and planning documents.

## Creative quality review

Every deliverable is checked for:
- fidelity to the brief and brand
- hierarchy, spacing, alignment and typography
- contrast, readability and mobile-safe composition
- image consistency, anatomy/object errors and visual artefacts
- accurate product claims, spelling and supplied facts
- correct dimensions, aspect ratio, duration and export format
- rights, attribution and permitted use of reference material

The art director should critique the work and initiate revisions before presenting it as final.

## Creative project data

Persist creative projects, briefs, brand kits, references, concepts, generation jobs, assets, asset versions, timelines, exports, review notes and approvals. Keep originals immutable; revisions create new versions. Store large binary assets in private object storage such as Cloudflare R2, not D1 rows.

## Integrations and constraints

Potential providers include OpenAI image generation, Cloudflare Workers AI where a suitable model is available, and specialist image/video providers such as Higgsfield. Availability, pricing, model permissions and output rights must be verified at integration time. Provider credentials stay server-side. Image/video generation may require paid credits; zero-budget operation should degrade gracefully to prompt/storyboard/design-spec workflows and any genuinely free quota.

Do not scrape private social accounts or bypass platform restrictions to obtain references. Use user uploads, authorised account connections and lawful public references.
