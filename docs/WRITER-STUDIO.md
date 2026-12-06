# Forge Writer Studio

## Product intent

Forge Writer is a separate, first-class writing application inside NEXORA FORGE. It is for novelists, authors, editors, researchers, scriptwriters and professional business writers. It must not feel like a chat window with a large text box. The manuscript belongs to the author; AI is an optional collaborator.

## Writing modes and deliverables

- Novels, short stories, novellas, poetry and literary nonfiction.
- Memoirs, biographies, essays, articles, newsletters and long-form editorial.
- Screenplays, stage plays, dialogue, podcasts, video scripts and advertising copy.
- Proposals, reports, business documents, website copy and professional correspondence.
- Book descriptions, synopses, query letters, author bios and publishing metadata.
- Developmental editing, line editing, copyediting, proofreading and continuity reviews.

## Dedicated author workspace

The writing space has its own navigation and visual identity:
- Library / projects / manuscripts.
- Book structure: parts, chapters, scenes, notes, research and appendices.
- Main manuscript editor with distraction-free and typewriter modes.
- Optional AI editor panel, hidden while drafting.
- Outline and scene board.
- Character, setting, timeline and continuity bibles.
- Research and source notes with citations/links.
- Version history, snapshots, compare and restore.
- Export and publishing preparation.

## Typewriter-accurate editor requirements

"Typewriter mode" means a predictable, precise writing surface, not a decorative animation:
- Cursor stays at a configurable vertical focus line while the manuscript scrolls beneath it.
- Stable keyboard behaviour for selection, arrows, Home/End, Page Up/Down, undo/redo and IME composition.
- No automatic rewriting, smart punctuation substitutions or silent formatting changes.
- Explicit controls for smart quotes, em dashes, auto-capitalisation and autocorrect; off by default in precision mode.
- Reliable paragraph breaks, tabs/indentation, scene breaks, headings and chapter boundaries.
- Configurable page width, line spacing, font, font size, margins and page view.
- Word/character/page estimates and chapter-level counts, clearly marked as estimates.
- Autosave with visible saved/saving/offline/error state; local recovery and server sync when authenticated.
- Keyboard shortcuts, accessible focus, mobile editing and external keyboard support.
- Markdown/plain-text import and export, DOCX/EPUB/PDF export through tested conversion services.

The editor must preserve exact user text. AI suggestions are shown as diffs or separate drafts and only applied after explicit acceptance. Never overwrite a manuscript silently.

## Human-professional writing engine

The writing model must work like a skilled author/editor:
- Ask what the piece is trying to achieve, who it is for, genre, voice, length, point of view, tense, audience and constraints.
- Preserve the author's voice and intentional stylistic choices.
- Understand narrative arc, scene goals, character motivation, pacing, subtext, dialogue, stakes, theme, continuity and point of view.
- Produce specific, original prose rather than generic filler, repetitive transitions or formulaic phrasing.
- Support developmental edit, structural edit, line edit, copyedit, proofread, critique, rewrite and continuation as separate operations.
- Give evidence-based editorial notes with examples and explain trade-offs.
- Maintain a style sheet and canon bible across long manuscripts.
- Use chapter-aware retrieval and summaries so long projects retain continuity without pretending the model has unlimited context.
- Track facts, unresolved threads, character knowledge and timeline contradictions.
- Support multiple languages and dialect choices; never flatten culturally specific voice without permission.
- Distinguish fact-checking from invention and attach sources for researched factual claims.
- No plagiarism: do not imitate a living author's exact style. Can discuss broad traits and genre conventions.

## Data and privacy

Persist writing projects, documents, chapters, blocks, outlines, notes, style sheets, canon facts, snapshots, comments, AI suggestions, revisions and exports. Keep every revision recoverable. Encrypt private manuscripts at rest where infrastructure supports it, enforce per-user access and do not train on manuscripts by default. User owns their writing and can export/delete it.

## Initial implementation phases

1. Dedicated Writer navigation and full-screen editor; local autosave, typewriter focus, word count, chapter list and text/Markdown export.
2. Authenticated manuscript persistence, snapshots, import and recovery.
3. AI writing/editing actions using configured provider router, explicit accept/reject diffs and project context.
4. Outliner, character bible, research notes, continuity tools and long-manuscript retrieval.
5. DOCX/EPUB/PDF publishing exports and collaboration.

## Current implementation status

The repository's current foundation does not yet include this dedicated editor, persistence API, AI writing tools, manuscript export pipeline or publishing integrations. This document specifies the target; implementation must be tracked separately.
