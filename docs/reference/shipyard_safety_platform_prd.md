# Shipyard Safety Replay Platform

## 0. Document purpose
This document is a build-ready product and engineering specification for a shipbuilding / ship repair safety platform that:
1. captures incident / near-miss / stop-work data by equipment and work scenario,
2. turns that data into multilingual training packages,
3. generates long-form safety videos from structured storyboards,
4. tracks worker completion and quiz performance, and
5. closes the loop by feeding training outcomes back into incident prevention.

This spec is written so a Codex agent can use it as the primary implementation brief.

---

## 1. Product definition

### 1.1 Working name
**Safety Replay**

### 1.2 Positioning
Not a generic LMS.
Not a document repository.
Not just incident reporting.

**Safety Replay is a recurrence-prevention platform that converts real incidents and near-misses from the company’s own shipyard into equipment-specific, multilingual, reviewable safety lessons.**

### 1.3 Core value proposition
"Workers understand safety better when the lesson uses the exact equipment, work scenario, and failure pattern that already happened in their own yard."

### 1.4 Target customers
- Primary: shipbuilding and ship repair companies
- Secondary: mid-size subcontractors operating inside major yards
- Tertiary: safety consulting / training units supporting shipyards

### 1.5 Primary user groups
1. **HSE Admin**
   - owns taxonomy, policy docs, knowledge base, publishing, analytics
2. **Safety Reviewer / Supervisor**
   - reviews incident records, approves generated scripts/videos/quizzes
3. **Foreman / Subcontractor Lead**
   - submits incident and near-miss records, assigns lessons
4. **Worker (Korean)**
   - watches lesson, completes quiz, acknowledges hazards
5. **Worker (Foreign-language)**
   - consumes localized lesson with simple language, captions, voiceover
6. **Executive / Site Safety Head**
   - views recurrence trends and completion data

---

## 2. Product goals and non-goals

### 2.1 Goals
- Reduce recurrence of equipment-specific incidents.
- Turn incident data into training content within 1 business day.
- Deliver multilingual lessons workers can understand before the next similar task.
- Track actual learning outcomes, not just video completion.
- Make safety knowledge reusable across subcontractors, shifts, and languages.

### 2.2 Non-goals
- Full HR LMS replacement
- Full PTW / LOTO platform replacement in v1
- Real-time CCTV risk detection
- Autonomous safety decision-making without human review
- Public content publishing

---

## 3. Core problem statement
Shipyards already have safety rules, checklists, and training. The failure is that training is too generic and too detached from the actual equipment, space, and working conditions where incidents happen.

This creates 5 repeated breakdowns:
1. The incident is recorded but not operationalized.
2. The same equipment hazard is rediscovered by the next worker.
3. Foreign-language workers receive generic translated content that lacks site context.
4. Training happens as compliance, not as pre-task risk understanding.
5. Supervisors cannot easily prove which lessons reduced recurrence.

**Product thesis:**
If the system can convert the company’s own incident data into equipment-specific, multilingual, scenario-based lessons with understanding checks, then safety education becomes operational and recurrence drops.

---

## 4. Product principles
1. **Company-specific over generic**
2. **Equipment-specific over department-wide**
3. **Near-miss first, not fatality reenactment**
4. **Understandability over cinematic complexity**
5. **Human approval before publish**
6. **Localization by comprehension, not literal translation**
7. **Training should start from real failure patterns**
8. **Every generated lesson must cite its source incident(s) and source rules**

---

## 5. MVP scope

### 5.1 In scope for MVP
- Equipment-specific incident / near-miss logging
- Voice memo transcription during reporting
- Incident normalization and taxonomy tagging
- RAG over internal SOPs + legal/KOSHA docs + incident corpus
- Storyboard generation for safety lesson
- Long-form video generation pipeline using short clip chaining
- Multilingual voiceover, subtitles, and slide cards
- Quiz generation and learner completion tracking
- Reviewer approval workflow
- Admin analytics dashboard

### 5.2 Out of scope for MVP
- Mobile native apps (web responsive only)
- Offline playback
- Direct ERP / MES integration
- Real-time shift handover orchestration
- Fine-grained per-frame computer vision validation

---

## 6. Information architecture

### 6.1 Admin web app
- Dashboard
- Incidents
- Equipment
- Lessons
- Review Queue
- Assignments
- Analytics
- Knowledge Base
- Settings

### 6.2 Worker learning app (mobile web first)
- Assigned lessons
- Lesson player
- Captions / language switcher
- Quiz
- Completion certificate / acknowledgement
- My history

---

## 7. Main entities

### 7.1 Incident
Represents accident, near-miss, hazard observation, or stop-work case.

### 7.2 Equipment
The unit used as the training anchor.
Examples:
- overhead crane
- chain block
- confined tank entry
- cutting torch station
- welding booth
- blasting / painting booth
- block upper deck temporary platform

### 7.3 Work scenario
Structured description of task context.
Examples:
- block upper welding before lifting
- tank internal TIG welding with argon
- engine room confined-space inspection
- crane-supported structure alignment

### 7.4 Lesson
A published learning object derived from one or more incidents.

### 7.5 Storyboard
Machine-readable plan for generated scenes, narration, captions, and quiz.

### 7.6 RenderJob
Async job chain that produces stills, clips, audio, final video, captions, thumbnails.

### 7.7 Assignment
Links worker(s) to a lesson.

### 7.8 Attempt
Tracks viewing, quiz, acknowledgement.

---

## 8. Functional requirements

## 8.1 Incident capture

### User story
As a supervisor or foreman, I want to log an incident or near-miss quickly with media and voice notes so the platform can convert it into training.

### Functional requirements
- Create incident with type:
  - accident
  - near_miss
  - hazard_observation
  - stop_work
- Required fields:
  - yard/site
  - contractor/company
  - equipment_id
  - work_type
  - occurred_at
  - location_zone
  - short_title
  - narrative
  - immediate_risk
  - actual_outcome
  - contributing_factors[]
  - corrective_actions[]
- Optional fields:
  - injured_count
  - lost_time
  - gas_measurements[]
  - permit_id
  - shift
  - weather / time of day
  - attachments[]
  - voice_note
- Upload media:
  - photos
  - short videos
  - documents
  - voice note
- Allow draft save.
- Allow face/ID/plate redaction before publish.
- Allow tagging multiple related equipment records.

### Acceptance criteria
- User can submit from mobile in under 4 minutes with only mandatory fields.
- Voice note can be transcribed into draft narrative.
- Incident record receives immutable event history.

## 8.2 Incident normalization

### User story
As an HSE admin, I want raw incident notes to become structured data I can search and reuse.

### Functional requirements
- Normalize incident into structured taxonomy:
  - equipment_category
  - work_category
  - risk_type
  - energy_source
  - failure_mode
  - root_cause_bucket
  - control_gap_bucket
- Extract standard fields from free text and transcribed audio.
- Generate `hazard_summary`, `unsafe_condition_summary`, `safe_behavior_summary`.
- Detect duplicate / similar incidents.
- Link incident to relevant SOP / policy docs.

### Acceptance criteria
- Generated normalization must be reviewer-editable.
- All structured outputs must conform to strict JSON schema.

## 8.3 Knowledge base + RAG

### Goal
Use incident data + company documents + external safety rules to create trustworthy lessons.

### Sources
1. Internal incident corpus
2. Internal SOPs and work procedures
3. Permit templates
4. Equipment manuals
5. Training documents
6. Legal/KOSHA guidance uploads

### Functional requirements
- Upload and version documents.
- Chunk and embed documents.
- Support retrieval by:
  - equipment
  - work type
  - risk type
  - language
  - effective date
- Every generated lesson section must store `source_refs[]`.

### Acceptance criteria
- Reviewer can see why each scene or rule was included.
- RAG retrieval must be filterable by site/company.

## 8.4 Lesson generation

### User story
As a safety reviewer, I want the system to generate a draft lesson from incidents so I review faster rather than write from scratch.

### Functional requirements
- Generate lesson package with:
  - lesson title
  - learning objective
  - target audience
  - key hazards
  - do / don’t list
  - storyboard
  - narration scripts by language
  - slide cards
  - quiz draft
- Allow lesson types:
  - short briefing (30–60 sec)
  - standard lesson (90–180 sec)
  - supervisor deep-dive (3–5 min)
- Must prefer near-miss reconstruction over injury depiction.
- Must generate “what happened”, “why it happened”, “what to check next time”, “correct method” sections.

### Acceptance criteria
- Reviewer can edit each scene, script, caption, and quiz question before render.
- Draft generation completes within async SLA.

## 8.5 Video generation pipeline

### Goal
Produce long-form training videos using OpenAI video + audio APIs while maintaining continuity across short clips.

### Core rule
Do **not** render injury moments, gore, explicit impact, or identifiable faces. Render hazard setup, unsafe precursor, pause/freeze highlight, then correct method.

### Functional requirements
- Build lesson as ordered scenes.
- Each scene has:
  - scene_id
  - duration_seconds (6–12 recommended)
  - objective
  - narration text
  - on-screen text
  - visual prompt
  - reference assets
  - continuity strategy
- Support two continuity modes:
  1. `FRAME_HANDOFF` (default)
  2. `VIDEO_EXTENSION` (optional future mode)
- `FRAME_HANDOFF` process:
  1. render clip N
  2. extract last frame of clip N with ffmpeg
  3. save frame as `continuity_image_n`
  4. use that image as `input_reference` for clip N+1 opening state
- Build final lesson with ffmpeg:
  - concat clips
  - mix narration
  - optional ducked ambience from clip audio
  - burn or attach subtitles
  - generate thumbnail + poster

### Safety / policy rendering rules
- Camera framing should naturally avoid faces by composition:
  - over-shoulder
  - top-down
  - gloved hands close-up
  - waist-down operator framing
  - rear three-quarter silhouette
  - tool-and-interface close-up
- Visuals should show:
  - equipment state
  - hazardous setup
  - boundaries / markings
  - correct PPE silhouette
  - safe method
- Never depict:
  - wounds
  - blood
  - body trauma
  - fall impact
  - collision impact close-up
  - identifiable real person likeness

### Acceptance criteria
- Long-form lesson can be rendered from scene chain without manual editing.
- Final output is reviewable before publish.
- Clip failures retry at scene level, not lesson level.

## 8.6 Multilingual lesson delivery

### Goal
Provide localized lessons that workers actually understand.

### Functional requirements
- Supported v1 languages:
  - Korean
  - English
  - Vietnamese
  - Thai
  - Indonesian (optional v1.1)
- Each lesson supports:
  - localized narration
  - localized captions
  - localized quiz
  - simplified reading mode
- Reviewer can compare source Korean and target translation side by side.
- Worker can switch language during playback.

### Acceptance criteria
- A lesson publish action is blocked until at least one required language pack is complete.
- Captions and narration stay aligned to scene timestamps.

## 8.7 Quiz and acknowledgement

### Goal
Measure comprehension, not only completion.

### Functional requirements
- Auto-generate quiz from lesson package.
- Question types:
  - single choice
  - multiple choice
  - true/false
  - sequence ordering
- Required acknowledgement prompt:
  - “I understand the key hazards and required controls for this equipment/task.”
- Allow retake policy by site.
- Store wrong-answer analytics per question.

### Acceptance criteria
- Quiz questions reference lesson scenes and key rules.
- Admin can see which hazard concept is most often misunderstood.

## 8.8 Assignment and analytics

### Functional requirements
- Assign by:
  - worker
  - contractor
  - crew
  - equipment family
  - job role
  - site
- Dashboard metrics:
  - completion rate
  - pass rate
  - average watch time
  - question miss rate by concept
  - repeat incident rate by equipment
  - open lessons by language

---

## 9. OpenAI-powered architecture

## 9.1 Model use by task

### A. Incident normalization / extraction
- API: Responses API
- Capability: function calling + structured outputs
- Purpose:
  - classify incident
  - extract hazard/control taxonomy
  - produce machine-safe JSON

### B. Knowledge retrieval planning / lesson draft
- API: Responses API
- Capability: tool calling into internal retrieval functions
- Purpose:
  - gather relevant incident history
  - gather relevant SOP + legal rules
  - draft lesson package

### C. Embeddings for retrieval
- API: Embeddings API
- Model family: text embedding model
- Purpose:
  - internal KB indexing
  - similarity search across incidents and rules

### D. Incident voice note transcription
- API: Speech-to-text
- Purpose:
  - convert supervisor voice notes into searchable report text

### E. Narration generation
- API: Text-to-speech
- Purpose:
  - create localized voiceover tracks

### F. Still image creation / scene concept art (optional)
- API: Images or image tool in Responses
- Purpose:
  - create reference stills when incident photos are insufficient

### G. Video clip generation
- API: Video API (Sora)
- Purpose:
  - render scene clips from storyboard

### H. Input / output moderation
- API: Moderation API
- Purpose:
  - classify text and image inputs before generation
  - classify output keyframes / thumbnails before publish

---

## 10. Official-doc-aligned implementation choices

### 10.1 Responses API orchestration
Use Responses API as the orchestration layer because it supports tools / function calling and structured outputs. Source of truth for the service should be JSON schemas.

### 10.2 Background tasks
Use background processing for lesson generation and media workflows. OpenAI background mode exists for long-running response jobs, but because media generation also includes non-OpenAI steps (ffmpeg, storage, QC), application-level job orchestration is still required.

### 10.3 Video jobs
Treat video generation as asynchronous. Subscribe to OpenAI webhooks for video completion/failure and persist job status in the platform database.

### 10.4 Long-form strategy
Even if longer video support is available in the Video API, keep the content system scene-based. Scene-based pipelines are easier to review, retry, localize, and safety-check.

---

## 11. Long-form video pipeline

## 11.1 Why scene-based assembly
The platform should not try to generate a single long continuous film in one shot. It should generate a sequence of short controlled scenes and assemble them.

Benefits:
- easier reviewer approval
- better continuity debugging
- localized audio replacement without rerendering video
- scene-level retries
- lower moderation risk

## 11.2 Standard lesson target duration
- default: 90–150 sec
- scene count: 8–14
- scene duration: 6–12 sec
- narration density: 1–2 sentences per scene

## 11.3 Scene structure
Each scene object:
```json
{
  "scene_id": "scene_03",
  "scene_type": "hazard_setup",
  "duration_sec": 8,
  "camera_plan": "top_down_deck_marking",
  "visual_focus": "crane load path crossing marked walkway",
  "narration_ko": "중량물 이동 구간 아래로 인원이 들어오면 낙하와 충돌 위험이 커집니다.",
  "caption_ko": "중량물 하부 진입 금지",
  "prompt_strategy": "sora_safe_industrial",
  "continuity_mode": "FRAME_HANDOFF",
  "input_reference_asset_id": "asset_lastframe_scene_02",
  "source_refs": ["inc_1002", "rule_kr_241_2", "sop_crane_02"]
}
```

## 11.4 Render phases
1. Generate storyboard
2. Generate per-language narration scripts
3. Generate optional still refs / title cards
4. Render video clips scene by scene
5. Extract continuity frames
6. Generate narration audio by language
7. Assemble master timeline
8. Add subtitles
9. Run moderation / QC
10. Publish or return for review

## 11.5 Continuity modes

### FRAME_HANDOFF (default)
Use when you want deterministic scene boundaries and easy retries.

Algorithm:
1. render scene_01
2. extract last frame -> `frame_01_end.png`
3. feed `frame_01_end.png` as `input_reference` to scene_02
4. render scene_02
5. repeat

### VIDEO_EXTENSION (future toggle)
If you later adopt a workflow that relies on `/v1/videos/extensions`, you can continue completed videos while preserving motion and scene continuity. Keep the storyboard engine scene-based so either strategy can be used.

## 11.6 Audio strategy
- Use Sora clip audio for low-level ambience only when useful.
- Use OpenAI TTS narration as the primary spoken track.
- Duck clip audio under narration.
- Always generate captions.
- Add AI-voice disclosure in player metadata / pre-roll text.

Recommended mix:
- narration peak: -3 dB
- ambience bed: -18 to -24 dB under voice
- caption safe region: lower third, not overlapping scene annotations

---

## 12. Prompting specification

## 12.1 Prompting philosophy
Do not prompt graphic injury. Do not build lessons around impact shots. Build lessons around:
1. hazard setup,
2. unsafe precursor,
3. pause/highlight,
4. correct method,
5. checklist reinforcement.

## 12.2 System prompt for lesson planner
```text
You are a shipyard safety lesson planner.
Your job is to convert structured incident data into an equipment-specific training package.
Prioritize prevention, not dramatization.
Use only provided incident facts and retrieved policy/SOP context.
Do not invent injuries or technical conditions not present in sources.
Return strict JSON only.
Every learning point must map to source_refs.
Prefer showing hazard setup and corrected work method rather than the injury event.
```

## 12.3 System prompt for multilingual simplifier
```text
You rewrite shipyard safety instructions for multilingual workers.
Your output must be short, direct, and easy to understand.
Prefer simple sentence structure.
Keep equipment names consistent with glossary.
Preserve operational meaning over literal translation.
Return structured JSON with source language and target language versions.
```

## 12.4 System prompt for quiz generator
```text
You generate short comprehension checks from a safety lesson.
Questions must test operational understanding, not trivia.
At least one question must test the highest-risk control failure.
At least one question must test the correct next action before work resumes.
Return strict JSON.
```

## 12.5 Scene prompt template for Sora 2 Pro
Use composition-led prompts that naturally avoid faces and graphic content.

```text
Industrial safety training reenactment in a shipyard environment.
Scene objective: {scene_objective}.
Setting: {setting_description}.
Equipment focus: {equipment_focus}.
Camera: {camera_plan}.
Action: {safe_or_unsafe_precursor_action}.
Visual emphasis: {boundary_markings_or_controls}.
Style: realistic industrial training footage, clean lighting, clear geometry, instructional pacing.
Audio intent: low industrial ambience only, no dramatic music, no crowd noise.
Duration target: {duration_sec} seconds.
Continuity cue: {continuity_summary}.
```

### Approved camera plans
- top-down equipment view
- over-shoulder operator view
- gloved hands close-up
- waist-down operator view
- rear three-quarter PPE silhouette
- wide overhead work zone
- close-up on valve, panel, hook, tag, gauge, or boundary marker

### Forbidden prompt classes in generator layer
Do not include:
- gore descriptors
- wound descriptors
- face emphasis
- likeness references
- cinematic violence language
- sensational or fear-based adjectives

Instead, encode safety by showing setup and corrected behavior.

## 12.6 Continuity prompt template
```text
Continue the same industrial training sequence with consistent layout, equipment position, lighting direction, camera motion style, and PPE silhouette.
Carry forward the same work zone boundaries and tool state.
Next action: {next_action}.
```

## 12.7 TTS prompt / instructions template
```text
Read in a calm, clear, instructor-like tone.
Pace should be steady and easy for workers to follow.
Emphasize equipment names and control actions.
Do not sound dramatic.
Pause slightly before warning statements.
```

---

## 13. Safety and moderation design

## 13.1 Why moderation is required at multiple stages
This system ingests real incident data and generates media. Risks include:
- graphic or overly vivid reenactments
- identifiable real workers in uploaded media
- accidental exposure of company-sensitive visuals
- mistranslations that change safety meaning

## 13.2 Moderation checkpoints
1. **Input moderation**
   - moderate incident text and uploaded images
2. **Redaction stage**
   - blur faces, IDs, badges, plates, personal names before generation context
3. **Prompt moderation**
   - validate scene prompts against internal safety rubric
4. **Output moderation**
   - sample keyframes every N seconds and moderate them
5. **Human approval**
   - no lesson publishes without reviewer signoff

## 13.3 Internal policy rules
- Real incident media is source-only by default, not directly shown to workers unless approved.
- Generated lesson visuals should be reenactments or abstracted demonstrations.
- Generated lesson must not depict the injury moment.
- Reviewer can force “slides-only mode” if video render is rejected.

---

## 14. Product workflows

## 14.1 Workflow A — incident to lesson
1. Foreman creates incident
2. Optional voice memo uploaded
3. System transcribes and normalizes
4. Reviewer validates taxonomy
5. User clicks “Generate lesson”
6. System retrieves related rules and incidents
7. System produces storyboard + scripts + quiz
8. Reviewer edits
9. User clicks “Render lesson”
10. Video/audio/subtitles generated asynchronously
11. Reviewer approves
12. Lesson published and assigned

## 14.2 Workflow B — lesson consumption
1. Worker opens assigned lesson
2. Chooses language or auto-detect language
3. Watches video with captions
4. Completes quiz
5. Accepts acknowledgement
6. Attempt recorded

## 14.3 Workflow C — recurrence analysis
1. HSE admin filters incidents by equipment
2. Sees recurrence trend
3. Sees lessons assigned for that equipment
4. Sees quiz miss patterns
5. Updates lesson or assigns refresher

---

## 15. Figma MCP design brief

## 15.1 Product surfaces
Create three surfaces:
1. **Admin Console (desktop first)**
2. **Reviewer Console (desktop first)**
3. **Worker Player (mobile first)**

## 15.2 Design principles
- industrial, calm, trustworthy
- not consumer-social
- not fear-based
- high contrast, PPE/work-glove friendly tap targets
- caption legibility first
- bilingual / multilingual layout ready

## 15.3 Figma file pages
1. Cover + Overview
2. Foundations
3. Tokens
4. Components
5. Admin – Dashboard
6. Admin – Incident Capture
7. Admin – Incident Detail
8. Admin – Storyboard Editor
9. Admin – Render Job Detail
10. Admin – Review Queue
11. Admin – Analytics
12. Worker – Assigned Lessons
13. Worker – Video Player
14. Worker – Quiz Flow
15. Empty / Error / Loading states
16. Developer handoff

## 15.4 Token guidance
### Colors
- Primary: `#163A63`
- Primary hover: `#1C4A7D`
- Accent safety blue: `#0E5AA7`
- Success: `#1F7A3D`
- Warning: `#B56A00`
- Error: `#B42318`
- Background: `#F7F9FC`
- Surface: `#FFFFFF`
- Border: `#D7DEE8`
- Text primary: `#1E2430`
- Text secondary: `#566173`

### Typography
- Title 32/40
- Section 24/32
- Card heading 18/26
- Body 14/22
- Caption 12/18
- Overline 11/16

### Radius
- cards 12
- input 10
- pill 999

### Spacing scale
- 4, 8, 12, 16, 24, 32, 40, 48

## 15.5 Required components
- App shell
- Left nav
- Top bar with site switcher and language switcher
- KPI stat card
- Incident card
- Equipment chip
- Risk chip
- Media uploader
- Voice note recorder card
- Storyboard scene card
- Timeline stepper
- Job progress card
- Review diff card
- Video player wrapper with caption toggle
- Quiz question card
- Score summary modal
- Assignment drawer
- Table with filters
- Multi-language content tabs

## 15.6 Key screens
### Admin Dashboard
- open incidents
- draft lessons
- render failures
- publish queue
- completion KPI
- recurrence by equipment

### Incident Create
- mobile-friendly step form
- sticky “save draft”
- media upload zone
- voice note capture

### Storyboard Editor
- left: source incident + retrieved rule refs
- center: ordered scene cards
- right: scene details, prompt, narration, captions

### Render Job Detail
- pipeline stepper
- per-scene render status
- retry button
- preview player
- moderation flags

### Worker Player
- hero lesson card
- video player
- captions on by default
- language switcher
- “key hazards” cards below video
- start quiz CTA

## 15.7 Figma MCP output requirements
Figma MCP should produce:
- named frames matching route names
- components with variants
- auto layout everywhere possible
- design tokens documented in a `tokens` section
- developer notes on padding, breakpoint behavior, and interaction states

---

## 16. Frontend specification

## 16.1 Recommended frontend stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- react-hook-form + zod
- next-intl
- video.js or native HTML5 video + custom controls

## 16.2 Route map
### Admin
- `/login`
- `/dashboard`
- `/incidents`
- `/incidents/new`
- `/incidents/:id`
- `/lessons`
- `/lessons/:id`
- `/lessons/:id/storyboard`
- `/renders/:id`
- `/assignments`
- `/analytics`
- `/knowledge-base`
- `/settings`

### Worker
- `/learn`
- `/learn/:assignmentId`
- `/learn/:assignmentId/quiz`
- `/learn/history`

## 16.3 Frontend state domains
- auth
- current site / tenant
- incident drafts
- lesson editor state
- render job state
- assignment / learner state
- locale state

## 16.4 Error handling
- inline validation for form fields
- recoverable upload retry
- stale render job polling recovery
- fallback to slides-only preview when video unavailable

## 16.5 Accessibility
- caption default on
- keyboard accessible admin flows
- color contrast AA minimum
- large touch targets in worker player

---

## 17. Backend architecture

## 17.1 Recommended backend stack
- FastAPI
- Pydantic v2
- SQLAlchemy 2.x
- Alembic
- PostgreSQL
- pgvector
- Redis
- Celery or Dramatiq workers
- ffmpeg service container
- S3-compatible object storage

## 17.2 Service boundaries
1. **API service**
   - auth
   - CRUD
   - assignment
   - review
   - analytics query
2. **AI orchestration service**
   - normalization
   - retrieval planning
   - lesson generation
3. **Media worker**
   - frame extraction
   - video rendering calls
   - audio generation
   - muxing / subtitles
4. **Moderation worker**
   - text/image moderation
   - output keyframe checks
5. **Search / KB service**
   - ingestion
   - chunking
   - embeddings
   - retrieval

## 17.3 Multi-tenant model
Each tenant = one company / site group.
All data scoped by `tenant_id`.
Support sub-scope by `site_id` and `contractor_id`.

---

## 18. Data model

### 18.1 Core tables
- tenants
- users
- roles
- sites
- contractors
- equipment
- incidents
- incident_media
- incident_taxonomy
- knowledge_documents
- knowledge_chunks
- lessons
- lesson_source_refs
- storyboards
- storyboard_scenes
- render_jobs
- render_job_steps
- lesson_assets
- assignments
- attempts
- quiz_questions
- quiz_answers
- audit_events

### 18.2 Suggested `incidents` schema
```sql
incidents(
  id uuid pk,
  tenant_id uuid not null,
  site_id uuid null,
  contractor_id uuid null,
  equipment_id uuid not null,
  type text check(type in ('accident','near_miss','hazard_observation','stop_work')),
  occurred_at timestamptz not null,
  shift text null,
  location_zone text null,
  short_title text not null,
  narrative text not null,
  immediate_risk text null,
  actual_outcome text null,
  status text default 'draft',
  submitted_by uuid not null,
  reviewed_by uuid null,
  created_at timestamptz not null,
  updated_at timestamptz not null
)
```

### 18.3 Suggested `lessons` schema
```sql
lessons(
  id uuid pk,
  tenant_id uuid not null,
  equipment_id uuid not null,
  lesson_type text check(lesson_type in ('briefing','standard','deep_dive')),
  title text not null,
  source_language text default 'ko',
  status text check(status in ('draft','in_review','rendering','ready','published','archived')),
  generated_from_incident_ids jsonb not null,
  approved_by uuid null,
  published_at timestamptz null,
  created_at timestamptz not null,
  updated_at timestamptz not null
)
```

### 18.4 Suggested `storyboard_scenes` schema
```sql
storyboard_scenes(
  id uuid pk,
  storyboard_id uuid not null,
  scene_order int not null,
  scene_type text not null,
  duration_sec int not null,
  camera_plan text not null,
  narration jsonb not null,
  captions jsonb not null,
  prompt_text text not null,
  continuity_mode text not null,
  input_reference_asset_id uuid null,
  source_refs jsonb not null,
  status text default 'draft'
)
```

---

## 19. API contract rules

### 19.1 Contract principles
- REST for business objects
- async jobs for generation
- webhooks for OpenAI video completion/failure
- signed upload URLs for media
- JSON-only request/response bodies
- explicit enum fields, never free-form status strings

### 19.2 Response envelope
Use plain resources for success. Use RFC7807-style error objects for failures.

### 19.3 Pagination
Cursor-based for activity and assets.
Offset okay for small admin tables.

### 19.4 Auth
- JWT bearer tokens
- role/tenant claims in access token

---

## 20. Async job design

## 20.1 Job types
- `incident.normalize`
- `incident.embed`
- `lesson.generate`
- `lesson.render_storyboard`
- `scene.render_video`
- `scene.extract_last_frame`
- `lesson.generate_tts`
- `lesson.assemble_video`
- `lesson.generate_quiz`
- `lesson.moderate_output`

## 20.2 Job states
- queued
- running
- waiting_external
- retrying
- failed
- completed
- cancelled

## 20.3 Retry policy
- OpenAI transient failures: exponential backoff, max 5 retries
- ffmpeg failure: max 2 retries
- moderation hard fail: no retry, move to review required
- scene-level failure does not invalidate other completed scenes

---

## 21. OpenAI integration design

## 21.1 Incident normalization request
- Input: incident narrative, transcript, tags, optional images
- Output: strict JSON taxonomy object
- Method: Responses API + function calling or structured outputs

## 21.2 RAG retrieval flow
1. fetch candidate chunks by equipment/work/risk filters
2. vector similarity search
3. rerank top K by task relevance
4. provide selected sources to lesson generator

## 21.3 Narration generation
Generate Korean master script first, then localized simplified scripts.
Each language script must preserve scene IDs and line boundaries.

## 21.4 TTS generation
Generate per-scene narration chunks, then concatenate into master track.
Why chunked audio instead of one whole file:
- easier re-render on single scene edits
- easier subtitle alignment
- easier language replacement

## 21.5 Sora video generation
### Clip render request
For each scene:
- model: `sora-2-pro`
- prompt: scene prompt
- size: 1280x720 for MVP, 1920x1080 optional for publish
- seconds: 6–12 target
- input_reference: last frame of previous scene where continuity is needed

### Optional future upgrade
If continuity is strong enough and API flow is simpler, support `POST /videos/extensions` behind a feature flag.

## 21.6 Moderation usage
- moderate incident text before generation
- moderate generated captions and narration text
- moderate keyframes from generated video

---

## 22. Media generation pipeline details

## 22.1 Scene render algorithm
```text
for each scene in storyboard:
  build prompt from template
  resolve input reference (if any)
  create OpenAI video job
  wait for webhook or poll
  download MP4
  store asset
  extract last frame
  store continuity frame
```

## 22.2 ffmpeg commands (conceptual)
- extract last frame:
  - `ffmpeg -sseof -0.04 -i input.mp4 -update 1 -q:v 2 output.png`
- concat MP4 clips:
  - concat demuxer or normalized re-encode pipeline
- mux narration and ambience:
  - use sidechain compression / audio ducking
- burn subtitles:
  - generate VTT/SRT then mux or burn depending on client support

## 22.3 Quality control checks
Per scene:
- file exists
- duration within tolerance
- resolution correct
- no moderation block
- continuity frame extracted

Per lesson:
- scene order complete
- audio duration aligned
- captions aligned
- poster generated

---

## 23. Quiz engine design

## 23.1 Question generation rules
Each lesson must produce:
- 1 hazard recognition question
- 1 control verification question
- 1 incorrect action question
- 1 restart / resume decision question
- optional language comprehension fallback question

## 23.2 Scoring
- default pass score: 80
- required acknowledgement independent of score
- failed workers may retry immediately or after cooldown depending on tenant policy

## 23.3 Analytics
Track:
- per-question failure rate
- per-equipment misunderstanding rate
- per-language misunderstanding rate
- question ambiguity flags from reviewer edits

---

## 24. Analytics spec

### Core KPIs
- incident-to-lesson turnaround time
- lesson publish rate
- assignment completion rate
- quiz pass rate
- recurrence rate by equipment before/after lesson publication
- top misunderstood controls
- lessons by language
- render failure rate

### Event schema
All key user actions emit analytics events:
- incident_created
- incident_submitted
- incident_normalized
- lesson_generated
- lesson_render_started
- scene_render_completed
- lesson_published
- assignment_created
- lesson_started
- lesson_completed
- quiz_submitted
- acknowledgement_signed

---

## 25. Security / privacy
- Tenant-level row scoping
- Presigned uploads only
- PII redaction before generation context
- Audit log for reviewer edits and publish actions
- Encryption at rest for stored media
- Role-gated incident media access
- Deleted source media should not automatically delete published lesson assets without admin confirmation

---

## 26. Non-functional requirements
- Admin dashboard initial load < 2.5s on broadband
- Incident save draft p95 < 800ms excluding upload
- Video generation is async; UI must tolerate multi-minute jobs
- Scene retry without full lesson rerender
- Horizontal scaling for workers and render jobs

---

## 27. Codex implementation notes

### 27.1 Monorepo structure
```text
repo/
  apps/
    web/
    api/
    worker/
  packages/
    contracts/
      openapi.yaml
      schemas/
    prompts/
      lesson_planner.md
      multilingual_rewriter.md
      quiz_generator.md
      sora_scene_templates/
    ui/
      tokens.ts
      components/
    media/
      ffmpeg/
  infra/
    docker/
    terraform/
```

### 27.2 Source of truth
- API source of truth: `packages/contracts/openapi.yaml`
- JSON schemas: `packages/contracts/schemas`
- Prompt templates: `packages/prompts`
- Design tokens: `packages/ui/tokens.ts`

### 27.3 Coding rules for Codex agent
- Generate backend models from JSON schema where possible.
- Keep all enums centralized.
- All generation steps must be idempotent by `job_id`.
- Scene renders must be resumable.
- Never hardcode language strings in frontend; use i18n keys.
- Treat uploaded media as untrusted until moderated and optionally redacted.

### 27.4 Suggested milestone plan
**Milestone 1**
- auth, tenants, incidents, uploads, transcription, normalization

**Milestone 2**
- KB ingestion, retrieval, lesson draft generation, storyboard editor

**Milestone 3**
- video render pipeline, audio pipeline, subtitles, review queue

**Milestone 4**
- worker player, assignments, quiz, analytics

**Milestone 5**
- optimization, multilingual QA, continuity tuning, recurrence analytics

---

## 28. Immediate next build order
1. Implement incident ingestion + upload flow
2. Implement incident normalization with strict JSON schema
3. Implement equipment taxonomy and KB ingestion
4. Implement lesson draft generation
5. Implement storyboard editor
6. Implement scene render worker
7. Implement TTS + subtitles
8. Implement final assembly
9. Implement worker player + quiz
10. Implement analytics dashboard

