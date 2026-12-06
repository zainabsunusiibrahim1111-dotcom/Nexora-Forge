# Visual Learning & Skill Studio

Forge's Skill Studio turns source material that the user is authorised to access into reusable, reviewable skill instructions.

## Current workflow

1. Add a YouTube or Instagram source URL, an image/photo reference, or manual notes.
2. Paste a transcript/captions or describe the visible steps, tools, composition and techniques. The Worker can retrieve YouTube oEmbed metadata for a supported public URL, but it does not claim to fetch the full video or transcript.
3. Save the source in D1.
4. Ask a configured model provider to generate a structured skill from the saved transcript and notes.
5. Review the draft and explicitly activate it.

Skill format includes purpose, use cases, inputs, procedure, quality checklist, common failures, example prompt, limitations and attribution.

## Platform boundaries

### YouTube
- Public oEmbed metadata may provide a title/thumbnail for supported public videos.
- Full video playback, transcript extraction, caption download and frame analysis are not implemented by this feature.
- Use YouTube's official APIs and permitted caption access where the authenticated account and video permissions allow it, or paste a transcript/captions that you are allowed to use.
- Never bypass access controls, age restrictions, paywalls or platform technical protections.

### Instagram
- Instagram's official Graph APIs are permissioned and focus on eligible professional accounts and media those accounts are authorised to manage.
- A public Instagram URL alone does not grant API access to arbitrary reels, stories, private accounts or user media.
- Connect an approved Meta app and account with the necessary permissions before adding automated import/webhooks. Until then, use your own authorised media or provide notes/transcripts manually.

### Photos and images
- The current Skill Studio accepts image descriptions and observations as learning material.
- Direct image upload, secure object storage, multimodal frame extraction and visual model analysis are a next phase; do not claim an image was inspected when only its URL or a text description was supplied.

## API

- `POST /api/learning/sources` — add a learning source.
- `GET /api/learning/sources` — list sources.
- `POST /api/skills/generate` — generate a skill from saved source IDs and/or supplied text material.
- `GET /api/skills` — list skills.
- `GET /api/skills/:id` — fetch a skill.
- `PATCH /api/skills/:id` — set status to `active` or `draft`.

All routes require the Forge bearer token. Skill generation uses the configured model router and may consume model quota or incur charges. Skills are saved as drafts; review them before activation.

## Next engineering phase
- Official YouTube OAuth/API integration for permitted metadata and caption access.
- Official Meta OAuth/Instagram Graph API integration for authorised account media.
- Upload pipeline to private R2 with signed URLs and file size/type checks.
- Image understanding and video frame sampling using a vision-capable model.
- Skill evaluation fixtures, versioning, source attribution and rollback.
- Apply activated skills to agent planning/execution with explicit user control.
