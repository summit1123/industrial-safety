# Figma MCP Brief — Safety Replay

## Objective
Create a B2B SaaS interface for a shipyard safety learning platform. The product turns real incident / near-miss data into equipment-specific multilingual training lessons.

## Core product surfaces
1. Admin Console (desktop-first)
2. Reviewer Console (desktop-first)
3. Worker Lesson Player (mobile-first)

## Design mood
- industrial
- trustworthy
- calm
- high legibility
- modern enterprise SaaS
- not playful, not social-media, not dramatic

## Core user tasks
### Admin
- review incident volume and lesson coverage
- create and edit incidents
- trigger lesson generation
- review render job status
- publish lesson
- assign workers
- inspect analytics

### Worker
- open assigned lesson
- choose language
- watch lesson with captions
- take quiz
- acknowledge understanding

## File structure
1. Cover
2. Foundations
3. Tokens
4. Components
5. Admin Dashboard
6. Incident Create
7. Incident Detail
8. Storyboard Editor
9. Render Job Detail
10. Review Queue
11. Lesson List / Detail
12. Worker Assigned Lessons
13. Worker Lesson Player
14. Worker Quiz
15. Empty / Error / Loading
16. Dev Handoff

## Design tokens
### Color
- primary #163A63
- primary-hover #1C4A7D
- accent-blue #0E5AA7
- success #1F7A3D
- warning #B56A00
- error #B42318
- bg #F7F9FC
- surface #FFFFFF
- border #D7DEE8
- text-primary #1E2430
- text-secondary #566173

### Typography
- Display 32/40
- H1 24/32
- H2 18/26
- Body 14/22
- Caption 12/18

### Radius
- card 12
- input 10
- chip 999

### Spacing
- 4, 8, 12, 16, 24, 32, 40, 48

## Required components
- App shell with left nav
- Header with site selector and language switcher
- KPI cards
- Filter bar
- Data table
- Incident summary card
- Media uploader
- Voice note recorder card
- Storyboard scene card
- Timeline stepper
- Render status card
- Diff / review card
- Video player with captions
- Quiz card
- Assignment drawer
- Toasts / dialogs / empty states

## Key screen details
### Incident Create
- 2-column desktop, 1-column mobile
- sticky right sidebar with save draft + submit
- media upload and voice note visible above the fold

### Storyboard Editor
- left panel: incident summary + source refs
- center: ordered scene cards
- right panel: selected scene editor

### Worker Player
- full-width video card
- captions on by default
- language switcher above player
- key hazard cards below player
- quiz CTA at bottom

## Accessibility
- AA contrast minimum
- mobile tap target >= 44px
- caption legibility first
- keyboard reachable admin controls

## Handoff expectations
- Use auto layout
- Create reusable components with variants
- Name frames by route and state
- Include dev notes for spacing, responsive behavior, and component props
