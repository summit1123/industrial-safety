# Stitch 디자인 프롬프트 가이드

## 1. 목적
본 문서는 `Shipyard Safety Video Generator MVP`의 1차 디자인 시안을 Stitch에서 뽑기 위한 프롬프트 가이드다.

이 가이드는 아래를 목표로 한다.

- 한 번에 너무 많은 화면을 요청하지 않도록 구조화
- 제품 성격에 맞는 톤을 유지
- Admin / Reviewer / Worker surface를 분리해 더 안정적으로 결과를 받기
- 바로 복붙 가능한 프롬프트 예시 제공

## 2. Stitch에 프롬프트 넣을 때 기본 원칙
Stitch에 디자인을 뽑을 때는 한 번에 "서비스 전체"를 던지기보다 아래 순서로 나누는 편이 좋다.

1. 제품 전체 톤과 정보 구조를 먼저 잡는 프롬프트
2. 핵심 화면 1개씩 따로 뽑는 프롬프트
3. 마지막에 동일 톤으로 화면 확장 요청

즉, 아래 순서를 권장한다.

- 1차: 전체 제품 스타일 및 정보 구조
- 2차: Admin Dashboard
- 3차: Incident Create
- 4차: Storyboard Editor
- 5차: Worker Lesson Player

## 3. 프롬프트에 꼭 들어가야 할 요소
Stitch 프롬프트에는 아래 요소를 항상 넣는 것이 좋다.

- 제품 종류
- 주요 사용자
- 핵심 작업
- 디자인 톤
- 화면 우선순위
- device 기준
- 반드시 들어갈 컴포넌트
- 지양할 스타일

## 4. 이 프로젝트의 디자인 방향
이 제품은 소비자 앱이 아니라 `조선소 안전교육용 B2B SaaS`다.

따라서 톤은 아래를 유지해야 한다.

- industrial
- trustworthy
- calm
- high-legibility
- enterprise SaaS
- not playful
- not social-media style
- not fear-based

색감은 아래 방향이 적합하다.

- deep navy
- muted steel blue
- off-white background
- orange or amber for warning
- green for safe state
- red only for critical error or blocked status

타이포그래피는 아래 성격이 적합하다.

- bold but clean headings
- high readability body text
- dense data UI but not cluttered

## 5. Stitch 프롬프트 작성 공식
아래 공식을 기본으로 쓰면 된다.

`Design a [product type] for [user]. The key jobs are [jobs]. Use a [tone] style. Prioritize [important UI goals]. The layout should be [layout pattern]. Include [required components]. Avoid [styles to avoid].`

한국어로 써도 되지만, 디자인 생성 도구는 영어로 넣는 편이 더 안정적인 경우가 많다.

## 6. 전체 제품 스타일용 마스터 프롬프트
아래 프롬프트는 첫 번째 입력용으로 권장한다.

```text
Design a B2B SaaS interface for a shipyard safety video generation platform called Safety Replay.

This product helps safety teams turn real shipyard incidents and near-miss cases into short training videos.

Primary users:
- HSE admin
- safety reviewer
- site supervisor
- mobile worker learner

Core product surfaces:
- admin dashboard
- incident creation form
- storyboard editor
- render job status screen
- mobile lesson player

Design direction:
- industrial
- trustworthy
- calm
- high legibility
- modern enterprise SaaS
- not playful
- not social-media-like
- not dramatic
- not fear-based

Visual style:
- deep navy primary
- steel blue accents
- off-white background
- white cards
- clear data tables
- structured spacing
- strong section hierarchy

Important UI goals:
- make complex workflows feel clear and controlled
- make media generation status easy to understand
- make safety-critical information highly readable
- support multilingual content

Components to include:
- left navigation
- top header
- KPI cards
- filter bars
- structured forms
- data tables
- storyboard scene cards
- render status cards
- video preview area
- mobile-first lesson player

Avoid:
- flashy startup landing page aesthetics
- playful illustrations
- neon gradients
- consumer social app patterns
- cluttered dashboard layouts
```

## 7. 화면별 프롬프트
한 번에 전체 화면을 다 뽑기보다 아래 프롬프트를 각각 따로 넣는 것이 좋다.

### 7.1 Admin Dashboard
```text
Design a desktop-first admin dashboard for a shipyard safety video generation platform.

The dashboard is used by HSE admins to monitor incident volume, lesson coverage, render failures, and completion trends.

Include:
- left navigation
- top header with site selector and language switcher
- KPI cards for incidents, lessons, failed renders, and completion rate
- incident trend chart
- lesson status table
- recent render jobs panel
- alerts for failed or blocked video generations

Style:
- industrial enterprise SaaS
- calm and trustworthy
- high contrast and readable
- structured grid layout
- deep navy and steel blue palette

Avoid playful or marketing-style visuals.
```

### 7.2 Incident Create
```text
Design a desktop-first incident creation screen for a shipyard safety platform.

This screen is used by supervisors to submit accident or near-miss cases that will later be turned into training videos.

Layout:
- two-column desktop layout
- sticky right sidebar
- clear section grouping

Include:
- incident title
- incident description
- equipment selector
- work scenario fields
- hazard point inputs
- corrective action fields
- media upload area
- voice note upload area
- save draft button
- generate storyboard button

The screen should feel operational, fast, and reliable, not decorative.
```

### 7.3 Storyboard Editor
```text
Design a storyboard editor for a shipyard safety training video generator.

This screen is used by reviewers to inspect and edit a 3-scene training video plan before render.

Layout:
- left panel for incident summary and source references
- center panel for ordered scene cards
- right panel for selected scene details

Include:
- scene cards with duration, camera plan, safety message, and continuity notes
- selected scene editor
- prompt text area
- reference frame preview
- render readiness indicators
- save and render actions

The UI should feel like a serious review tool for production content, not a creative social editor.
```

### 7.4 Render Job Detail
```text
Design a render job detail page for a shipyard safety video platform.

This page shows the progress of scene-by-scene video generation.

Include:
- overall job progress
- scene-by-scene status list
- failed scene alerts
- retry actions
- reference frame thumbnails
- final assembly status
- output asset summary

Style:
- technical and operational
- easy to scan
- high status clarity
```

### 7.5 Worker Lesson Player
```text
Design a mobile-first worker lesson player for a shipyard safety training platform.

This screen is used by workers to watch short training videos derived from real incidents.

Include:
- video player
- captions enabled by default
- language switcher
- key hazard cards below the player
- clear completion CTA
- strong tap targets

Style:
- simple
- trustworthy
- highly readable
- not entertainment-like
- suitable for industrial workers on mobile devices
```

## 8. Stitch에 넣을 때 추가로 같이 말하면 좋은 문장
아래 문장은 필요할 때 덧붙이면 결과가 더 안정적일 수 있다.

### 정보 밀도 강조
```text
Make the interface information-dense but still clean and highly readable.
```

### 엔터프라이즈 느낌 강조
```text
Use a polished enterprise software layout rather than a consumer app layout.
```

### 산업 현장 느낌 강조
```text
The product should feel grounded in a real shipyard environment, not generic corporate software.
```

### 다국어 대비 강조
```text
Ensure the layout can support multilingual labels, captions, and content switching.
```

## 9. 피해야 할 프롬프트 방식
아래처럼 너무 추상적으로 넣으면 결과가 흐려질 가능성이 높다.

- "멋진 SaaS 대시보드 만들어줘"
- "예쁜 관리자 화면"
- "현대적인 UI"
- "깔끔한 비디오 플랫폼"

대신 아래처럼 구체화해야 한다.

- 누가 쓰는지
- 무엇을 하는 화면인지
- 어떤 정보가 우선인지
- 어떤 스타일을 피해야 하는지

## 10. 추천 입력 순서
실제로는 아래 순서로 넣는 것을 권장한다.

1. `마스터 프롬프트`
2. `Admin Dashboard`
3. `Incident Create`
4. `Storyboard Editor`
5. `Worker Lesson Player`

이렇게 하면 먼저 전체 톤이 잡히고, 이후 화면별 확장이 더 일관되게 나온다.

## 11. 현재 프로젝트 기준 가장 추천하는 첫 입력
처음에는 아래 프롬프트 하나만 넣는 것을 추천한다.

```text
Design a B2B SaaS interface for a shipyard safety video generation platform called Safety Replay.

The platform helps safety teams convert real shipyard incidents and near-miss cases into short training videos for workers.

Create a modern enterprise design system and initial product direction for these surfaces:
- admin dashboard
- incident creation screen
- storyboard editor
- render job detail
- mobile worker lesson player

The design must feel industrial, trustworthy, calm, high-legibility, and operational.

Use:
- deep navy
- steel blue
- off-white backgrounds
- white cards
- amber warning accents
- green safe-state indicators

The UI should support multilingual content and video generation workflows.

Avoid:
- playful startup aesthetics
- bright neon gradients
- social media patterns
- flashy marketing visuals
- fear-based safety visuals
```

## 12. 한 줄 요약
Stitch에는 `예쁜 UI`를 요청하는 것이 아니라, `누가 무엇을 왜 하는지 + 어떤 톤이어야 하는지 + 어떤 화면이 필요한지`를 구조적으로 써야 한다.
