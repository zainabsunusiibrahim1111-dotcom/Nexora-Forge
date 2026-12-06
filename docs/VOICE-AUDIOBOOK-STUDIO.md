# Forge Voice & Audiobook Studio

## Product intent

Forge Voice is a natural-speech production studio for voiceovers, narration, character dialogue, podcasts and audiobooks. Forge Audiobook Studio turns a manuscript into a complete, quality-controlled audiobook. The target experience is comparable to specialist AI voice platforms, while remaining provider-neutral and free-first.

A speech model is not free merely because its API is wrapped in code. High-quality speech synthesis requires inference compute, and commercial-use rights vary by model/provider.

## Voiceover capabilities

- Natural narration for advertisements, UGC-style scripts, explainers, product films, reels and presentations.
- Multiple speaker profiles and fictional character voices.
- Voice direction: warm, authoritative, intimate, energetic, conversational, documentary, dramatic and restrained.
- Control of pace, pauses, emphasis, pronunciation, emotion and delivery where the engine supports it.
- Language and accent selection with clear quality labels; include Nigerian English and supported Nigerian languages only when the model can render them reliably.
- Pronunciation dictionary for names, Hausa/Arabic terms, places, brands and specialist vocabulary.
- Script editor with sentence-level regeneration and take comparison.
- Audio preview, waveform, trim, silence removal, fades, loudness normalisation and export.
- Captions/transcripts with word or phrase timing where supported.
- Commercial-use and attribution/licence metadata on each voice/model.

## Voice identity and consent

- Use built-in licensed voices or fictional voice profiles by default.
- Clone a real person's voice only after recording explicit, revocable permission and verifying the user has authority to grant it.
- Never impersonate a person or create deceptive endorsements, fake customer statements or fraudulent calls.
- Preserve consent provenance, scope, expiry and deletion request.
- Do not use public audio as permission to clone a voice.

## Provider architecture

Use adapters with a common contract for text-to-speech, streaming speech, voice listing, pronunciation dictionaries, speech marks, voice design, consented voice cloning, job status, audio retrieval, usage and cost metadata.

Evaluate:
- Local/open models such as Piper and Kokoro for free/self-hosted narration where their current licences, languages and voice quality meet requirements.
- Higher-quality specialist TTS providers through optional bring-your-own-key adapters, including ElevenLabs-compatible workflows where authorised.
- Cloudflare Workers should coordinate jobs and metadata, not run heavy neural TTS inference themselves.

For each model/voice record model version, sample rate, language/accent, supported controls, licence, commercial-use permission, compute needs, latency, limits and last verification. Never claim parity with ElevenLabs before listening tests validate it.

## Audiobook production workflow

1. Import manuscript from Writer or upload a supported document.
2. Parse chapters and front/back matter without changing the source.
3. Clean production markup while preserving text; create a pronunciation dictionary.
4. Choose narrator voice, language, accent, pacing and performance direction.
5. Assign optional fictional voices to dialogue/characters with consistency controls.
6. Generate a short audition sample for approval before batch narration.
7. Render chapter-by-chapter jobs with checkpoints, retries and resumable progress.
8. Assemble chapters, opening/closing credits and optional section breaks.
9. Edit breaths/pauses/silence, remove artefacts, normalise loudness and inspect clipping.
10. Compare audio to source text for omissions, repeated phrases and pronunciation errors.
11. Produce chapter files, full audiobook, cover art, metadata, transcript and quality report.
12. Export in requested platform formats after validating their current technical specifications.

## Audio quality gates

- Source-text fidelity and no missing/repeated passages.
- Consistent narrator identity, pacing, pronunciation and emotional delivery.
- No clipping, severe artefacts, abrupt cuts or unnatural gaps.
- Correct chapter order, naming, metadata and sample rate.
- Loudness/peak compliance against the selected distributor's current requirements.
- Human listening review before final publication.
- Preserve a mapping from audio segments back to manuscript paragraphs for corrections.

## Data and infrastructure

Store manuscripts and audio binaries in private object storage such as R2; store job metadata and chapter state in D1. Use a durable queue for long-running generation and a separate worker/inference service. Support progress, pause/resume, cancellation, retries, storage quotas and deletion. Never place large audio blobs in D1.

## Zero-budget strategy

- Ship script preparation, pronunciation dictionaries, chapter splitting, local audio assembly and quality reports first.
- Offer a local/self-hosted lane for compatible open models where the user has suitable hardware.
- Use truly free quotas only within current provider terms.
- Paid providers must be opt-in and display estimated usage before generation.
- BYO-key and user-owned GPU options are supported.
- If no speech engine is configured, allow export of production-ready scripts and chapter packages; do not pretend audio was generated.

## Current implementation status

No speech-generation adapter, voice library, audio preview/editor, audiobook job queue, TTS worker or audiobook export pipeline is implemented in the current repository. This document defines the target, not a live feature.
