# Forge Personal Manager

## Product intent

Forge Personal Manager is a private, user-controlled personal operating system. It helps the owner remember chosen context, coordinate personal responsibilities and businesses, prepare daily briefings, plan time and follow through. It is not a surveillance system, therapist, doctor, lawyer or autonomous authority over the user's life.

## Personal context and memory

Create an editable Personal Profile with separate, optional sections:
- About me: preferred name/pronunciation, time zone, location at city/region level, languages, communication preferences and working hours.
- Goals: personal, learning, family, creative, financial and professional goals.
- Routines: recurring habits, preferred planning style, focus windows and non-working time.
- Responsibilities: user-entered commitments, deadlines, recurring tasks and important dates.
- Preferences: decision style, notification preferences, dietary/travel/work preferences if the user chooses to provide them.
- Boundaries: topics or information Forge should not retain, actions requiring approval and quiet hours.

Business context is stored separately by workspace. Each business has its own profile, goals, products, customers, brand voice, current projects, financial assumptions, key dates, connected tools and operating procedures. A user can explicitly link relevant business context to a personal plan without exposing all business records.

Memory must be transparent and user-controlled:
- Ask before importing contacts, calendars, email, files or other private sources.
- Show source, date, confidence and last-confirmed status for remembered facts.
- Let the user inspect, correct, pin, expire, export and delete memory records.
- Support "do not remember this" and "do not use this here".
- Separate personal and business tenants/data; enforce per-user access.
- Encrypt sensitive records, minimise retention and provide deletion propagation to backups/connectors where feasible.
- Never infer sensitive personal attributes or treat model guesses as facts.
- Never train on private personal or business data by default.

## Daily manager workflow

At a user-selected time and time zone:
1. Collect approved calendar events, task lists, reminders, project milestones and user-entered priorities.
2. Check freshness and source reliability; surface missing integrations.
3. Produce a concise morning brief: date, weather only if enabled, appointments, deadlines, top priorities, business status, personal commitments and suggested focus blocks.
4. Propose a realistic time-blocked plan that includes travel/buffer, meals, prayer/rest or personal routines only if the user chooses them, and contingency time.
5. Ask for confirmation before creating calendar events, sending messages or changing tasks in connected services.
6. During the day, support quick capture, rescheduling, progress check-ins and end-of-day review.
7. Carry unfinished work forward only with user approval or an explicitly configured rule.

## Manager capabilities

- Daily, weekly and monthly briefs.
- Personal and business task lists, goals, milestones and reminders.
- Priority scoring with transparent reasoning, not opaque urgency.
- Calendar view, focus blocks, recurring routines and conflict detection.
- Cross-business overview with separate business drill-down.
- Meeting preparation and follow-up drafts when authorised source material exists.
- Delegation of tasks to Forge departments (coding, marketing, finance, writing, design, publishing).
- Decision log and commitments tracker.
- "What needs my attention?" and "What can wait?" summaries.
- Voice or text quick capture.
- Offline capture and sync conflict resolution.

## Integrations

Use official OAuth/connector scopes for Google/Microsoft calendars, email, task managers and messaging. Calendar/email access is opt-in and least-privilege. Do not claim to monitor or schedule anything until the relevant connector is active. Daily brief scheduling needs a durable scheduler/automation service, not a browser tab that must remain open.

## Autonomy and approvals

- Suggest: no external actions.
- Prepare: draft events/messages/tasks, wait for approval.
- Execute approved: perform the exact approved action.
- Never send messages, cancel appointments, spend money, share private information, or make irreversible changes without explicit authorisation.
- User can pause all proactive activity and set quiet hours.

## Initial delivery phases

1. Personal profile and separate business workspaces with editable user-owned memory.
2. Daily planner with manual tasks, routines, priorities and local day brief.
3. Authenticated cloud persistence, audit history, export/delete.
4. Calendar/task integrations and scheduled briefing.
5. Cross-department manager orchestration and proactive but permissioned follow-up.

## Current status

This is product specification. The existing Forge application does not yet implement the personal memory vault, personal manager, daily brief scheduler, calendar integrations or persistent cross-device profile.
