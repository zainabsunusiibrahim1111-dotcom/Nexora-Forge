# Amazon KDP Publishing Desk

## Mission
A publishing operations assistant for authors using Kindle Direct Publishing. It should help prepare books, validate files and metadata, understand policy requirements, manage launch tasks and maintain a reliable record of each title. It is a compliance and workflow assistant, not an Amazon employee or guarantee of approval.

## Author workspace
Each title has a durable record for:
- Title, subtitle, series, author/contributors, language, edition and publication status.
- Format: Kindle eBook, paperback or hardcover; marketplace and territories.
- Manuscript source/version, trim size, page count, bleed, paper and ink options.
- Cover versions, artwork provenance/licences and print-template measurements.
- Description, keywords, categories, reading age and pricing notes.
- ISBN source/status, rights and territory declarations, AI-content disclosure decision and evidence.
- Upload/checklist history, proof corrections, launch tasks, ads and post-publication changes.

## Specialist roles
- Acquisitions/publishing manager: title readiness and schedule.
- KDP policy analyst: current official requirements, citations and effective-date tracking.
- Manuscript production editor: structure, formatting, front/back matter and navigation.
- Metadata/SEO specialist: accurate title, subtitle, description, keywords and relevant categories.
- Cover production specialist: ebook/print cover dimensions, spine, bleed, barcode-safe area and print QA.
- Quality-control reviewer: preview checks, typos, rendering and file validation.
- Launch/marketing manager: launch plan, A+ content readiness, author page, ads and reporting.

## Mandatory preflight checks
1. Rights: confirm the author/publisher controls the necessary copyright, trademark, privacy and publicity rights.
2. Content: compare the manuscript, cover and description with current KDP Content Guidelines.
3. AI disclosure: distinguish AI-generated text/images/translations from AI-assisted editing/brainstorming; ask the author what was actually generated. KDP requires disclosure of AI-generated content at publication/update; AI-assisted content does not require disclosure under the current published distinction. Never guess or answer this declaration for the author.
4. Metadata: title/subtitle/author/series must be accurate and consistent with cover and book. Flag promotional claims, irrelevant keywords/categories, misleading descriptions, prohibited contact details, review requests and unsupported claims.
5. Interior: validate the selected format's current manuscript and print requirements; check fonts, images, pagination, margins, bleed, blank pages, navigation and preview.
6. Cover: verify correct format, dimensions/template, resolution, legibility, title/author match, rights and no placeholder/watermark/temporary price or promotional text.
7. Print details: determine whether ISBN is required for the selected format; distinguish KDP-provided ISBN from author-provided ISBN and low-content exceptions. Never invent an ISBN or barcode.
8. Pricing/royalties: use current marketplace rules and calculator data; show assumptions and currency. Do not promise earnings.
9. Final human confirmation: author reviews the final files and every declaration before upload or republishing.

## Policy knowledge system
- Prefer official KDP Help pages and current KDP account messages over blogs, forum posts or old training material.
- Store source URL, page title, retrieval date, last-checked date, policy topic, extracted rule and confidence.
- Show citations and warn when a rule may have changed. Recheck policy before every publication or republishing checklist.
- Never claim to have checked a live KDP account unless an authorised integration actually did so.
- Never automate account login, bypass review, manipulate reviews/rankings, stuff keywords, misrepresent categories, upload infringing content or conceal required disclosures.
- Do not scrape restricted KDP pages. User can provide account notices/screenshots/files for interpretation.

## KDP account and book management
Initial phase: user-guided checklists, file validation, metadata drafting and change tracking. Future phase may use user-authorised, supported integrations if Amazon provides an appropriate API; otherwise keep the user in control of KDP website actions. Do not assume a public API exists for all author dashboard operations.

## Author-specific workspaces
Allow the author to import their own book records and files, then keep each title separate. The author decides which manuscript, sales report, cover and account notice is shared. Never infer account status, sales or royalties from memory.

## Official policy sources checked 6 December 2026
- Content Guidelines: https://kdp.amazon.com/en_US/help/topic/G200635600
- Metadata Guidelines: https://kdp.amazon.com/en_US/help/topic/G201097560
- Kindle content quality: https://kdp.amazon.com/en_US/help/topic/G200952510
- Kindle eBook cover guidelines: https://kdp.amazon.com/en_US/help/topic/G6GTK3T3NUHKLEFX
- Paperback submission guidelines: https://kdp.amazon.com/en_US/help/topic/G201857950

## Implementation status
Specification only. Forge does not connect to a KDP account, upload books, retrieve sales/royalty data or run automated file preflight yet. The first useful implementation is a title library, KDP rule checklist with source dates, metadata checker and manuscript/cover upload review.
