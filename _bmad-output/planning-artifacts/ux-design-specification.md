---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
lastStep: 14
inputDocuments:
  - "_bmad-output/planning-artifacts/prd.md"
  - "_bmad-output/planning-artifacts/product-brief-soundscope-2026-02-13.md"
  - "_bmad-output/planning-artifacts/prd-validation-report.md"
project_name: "soundscope"
user_name: "Pedroid"
communication_language: "English"
document_output_language: "English"
user_skill_level: "intermediate"
date: "2026-02-14T18:10:45Z"
---

# UX Design Specification soundscope

**Author:** Pedroid
**Date:** 2026-02-14T18:10:45Z

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

SoundScope is a mobile-first music intelligence product that helps users control and understand their real listening behavior, then uses that understanding to guide what they may want to hear next. The core UX promise is a fast, personal "Wrapped moment" that turns passive listening data into actionable self-awareness without complexity.

### Target Users

Primary users are data-curious Spotify listeners who feel overwhelmed by the amount of music available online and want guidance. They are mostly mobile users and often engage in late-night sessions, where they want quick insight and low-friction exploration rather than heavy analysis workflows.

### Key Design Challenges

The UX must deliver meaningful insights and recommendation guidance while preserving speed and simplicity on mobile. It must also build trust by clearly connecting guidance to actual listening behavior, not generic suggestions. Finally, the experience should fit late-night usage patterns with calm, focused, low-effort interactions.

### Design Opportunities

A strong perception-vs-reality reveal can become a recurring "Wrapped ritual" that drives retention. SoundScope can differentiate by acting as a practical guide through music abundance, not just a stats viewer. Fast snapshot and comparison patterns can reinforce progress and help users understand their evolving musical identity over time.

## Core User Experience

### Defining Experience

SoundScope's core experience is a fast, mobile-first listening intelligence loop that helps users understand what they actually hear versus what they think they hear, then guides what to explore next. The primary usage pattern is quick insight checks with low cognitive load, designed to feel like a nightly ritual rather than a complex analysis task.

### Platform Strategy

MVP should ship as a responsive, mobile-first web application with touch-priority interaction patterns. Desktop remains supported but secondary. Native app expansion can be deferred until the core value loop is validated. Full offline mode is not required in MVP; instead, the product should provide graceful degraded behavior and cached read states where feasible.

### Effortless Interactions

Spotify connection and session continuity should be seamless, including automatic token refresh and clear reconnect recovery when needed. The first personalized Wrapped insight must appear quickly with minimal steps. Saving snapshots and comparing periods should be one-tap, with simple directional meaning. Guidance should feel automatic and relevant, not manual or configuration-heavy.

### Critical Success Moments

The first critical success moment is the immediate "Wrapped reveal" after login, where users see a surprising perception-vs-reality insight. A second success moment is getting clear guidance through musical abundance, helping users decide what to hear next. Make-or-break flows are authentication continuity, fast/complete report rendering, and reliable snapshot save/compare behavior.

### Experience Principles

1. Insight in seconds, not minutes: prioritize speed and clarity in every core flow.
2. Guide, don't overwhelm: convert raw listening data into practical next actions.
3. Mobile ritual first: optimize for touch and late-night low-friction use.
4. Trust through reliability: resilient auth, transparent degraded states, and dependable snapshot history.

## Desired Emotional Response

### Primary Emotional Goals

The primary emotional goal is to make users feel in control of their musical identity through clear, personal insight. SoundScope should replace uncertainty with confidence by showing what users actually listen to and turning that into useful guidance for what to explore next. The emotional tone should be calm, intelligent, and immediately valuable rather than flashy or noisy.

### Emotional Journey Mapping

At discovery, users should feel curious and intrigued by the promise of understanding their real listening behavior. During first use, they should feel surprised in a positive way by the Wrapped perception-vs-reality reveal. After completing the core flow, they should feel guided and reassured that they now have a clearer path through music abundance. If problems occur (slow data, partial data, auth issues), they should still feel informed and supported, not blocked. On return visits, they should feel continuity and momentum as their listening story evolves over time.

### Micro-Emotions

The critical micro-emotions are confidence over confusion, trust over skepticism, and accomplishment over frustration. A lighter layer of delight should appear at key reveal moments, but reliability and clarity must dominate. The product should also create a subtle feeling of personal recognition, where users feel "this understands my taste," especially in guidance and comparisons.

### Design Implications

To create confidence, the UX should prioritize fast loading, clear hierarchy, and plain-language interpretations of listening patterns. To build trust, insights and recommendations should be explicitly tied to actual user behavior, with transparent labels for estimated or incomplete data. To support calm late-night use, interactions should be low-friction, with focused screens, simple choices, and minimal cognitive overhead. To reinforce accomplishment, key actions like saving and comparing snapshots should feel immediate and reliable.

### Emotional Design Principles

1. Turn overwhelm into direction with concise, behavior-based guidance.
2. Prioritize calm clarity over visual noise in every core flow.
3. Use surprise responsibly: reveal unexpected insights while preserving trust and explainability.
4. Design for emotional continuity so each return visit feels like progress in a personal music journey.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

Spotify demonstrates how to make music exploration feel personal and alive through strong recommendation surfaces, clear content grouping, and familiar interaction models for listeners. Its strength for SoundScope is contextual relevance: users already understand Spotify's music language, so borrowing structural cues can reduce learning friction.

Shazam demonstrates extreme simplicity in core action design. Its value is immediate utility with minimal decision overhead. For SoundScope, this translates into fast first-use clarity: users should get to insight quickly without configuration burden, especially on mobile and late-night usage.

Steam contributes a sense of fun and ongoing engagement through discovery loops, progression, and return motivation. For SoundScope, this suggests UX patterns that make users feel they are building a personal listening journey over time, not just viewing static reports.

### Transferable UX Patterns

Navigation patterns:
- Spotify-like modular content sections can organize Wrapped insights, comparisons, and guidance into predictable chunks.
- Shazam-like "single dominant action first" can focus the first session on one high-value reveal before exposing depth.

Interaction patterns:
- One-tap primary flow (inspired by Shazam) should guide users from login to first perception-vs-reality insight with minimal steps.
- Progressive discovery (inspired by Steam) can reveal deeper trends only after core insight is delivered, preserving speed and simplicity.

Visual patterns:
- Music-native visual language (inspired by Spotify) can improve familiarity and trust for target users.
- Rewarding progress cues (inspired by Steam) can reinforce snapshot history and return behavior without adding complexity.

### Anti-Patterns to Avoid

- Feature-dense dashboards at first touch that create cognitive overload and weaken the Wrapped moment.
- Generic recommendation surfaces that are not clearly tied to actual listening behavior.
- Heavy multi-step onboarding before users see personal value.
- Noisy visual treatment that conflicts with calm late-night mobile usage.
- Hidden failure states (auth/data issues) that reduce user trust instead of explaining status clearly.

### Design Inspiration Strategy

What to adopt:
- Clear music-centric hierarchy and personalization cues from Spotify.
- Instant, low-friction primary action philosophy from Shazam.
- Fun progression and return motivation patterns from Steam.

What to adapt:
- Spotify depth should be simplified for a speed-first MVP and mobile-first context.
- Steam-like engagement mechanics should be translated into lightweight ritual/progress cues, not gaming complexity.

What to avoid:
- Overloaded first-session interfaces and ambiguous recommendation logic.
- Any interaction pattern that slows first insight delivery or breaks trust in data reliability.

This strategy keeps SoundScope distinct: a calm, fast, guidance-first music intelligence experience that combines familiarity, simplicity, and long-term engagement.

## Design System Foundation

### 1.1 Design System Choice

SoundScope will use a themeable design system based on Tailwind CSS with shadcn/ui as the component foundation. This approach balances delivery speed with enough flexibility to create a distinctive, calm, music-native mobile-first experience.

### Rationale for Selection

This choice aligns with the project's speed-first MVP strategy while preserving brand and emotional control. It supports rapid implementation of core flows (login, Wrapped reveal, snapshot save/compare) without locking the product into a rigid visual language. It also enables lightweight, touch-friendly component composition suited to mostly-phone usage and late-night interaction contexts.

### Implementation Approach

Build the MVP using a token-driven Tailwind theme and a curated subset of shadcn/ui components for core flows only. Prioritize high-reuse primitives (buttons, cards, tabs, sheets, dialogs, toasts, form controls) and avoid broad component sprawl. Establish clear component states for loading, degraded data, and auth recovery to preserve trust and continuity.

### Customization Strategy

Define a SoundScope-specific design token layer (color, typography, spacing, radius, motion) on top of the base system. Adapt default components to emphasize fast scanning, low cognitive load, and calm clarity. Keep customization focused on interaction quality and emotional tone rather than heavy visual ornamentation, ensuring consistency and maintainability as the product scales.

## 2. Core User Experience

### 2.1 Defining Experience

The defining experience of SoundScope is: connect Spotify and immediately receive a personal "perception vs reality" Wrapped reveal that explains what the user actually listened to and what to explore next. This is the interaction users should describe to friends because it combines surprise, clarity, and practical guidance in one fast flow.

### 2.2 User Mental Model

Users currently rely on annual Spotify Wrapped or generic stats tools, so they expect either delayed novelty or raw data with little guidance. They come in thinking "show me what I listened to" but quickly need "help me understand what this means and what to play next." Their preferred model is a simple, mobile-first check-in, not deep setup or complex analytics navigation. Confusion risks are unclear recommendation logic, dense dashboards, and unclear data freshness when Spotify responses are partial.

### 2.3 Success Criteria

The core experience succeeds when users can complete first-value insight in seconds and feel both surprised and in control.

Success indicators:
- Users reach first meaningful perception-vs-reality insight quickly after auth.
- Users can understand "why this insight matters" without external explanation.
- Users can take one next action immediately (save snapshot, compare period, or follow guidance) with minimal friction.

### 2.4 Novel UX Patterns

SoundScope should primarily use established UX patterns users already understand: stacked insight cards, ranked music entities, and one-tap primary actions. The innovation is in combining these familiar patterns into a guided "reality gap" narrative that moves from observation to action. This reduces learning cost while still delivering a distinct product experience.

### 2.5 Experience Mechanics

1. Initiation:
- User opens SoundScope and taps the primary call to connect or continue with Spotify.
- Returning users are resumed automatically when session is valid.

2. Interaction:
- System loads latest monthly insight set and surfaces a top-level perception-vs-reality card first.
- User scrolls key insight modules and can tap one primary action (save, compare, or follow guidance).

3. Feedback:
- Immediate visual confirmation for loading, completion, and actions.
- Clear labels for estimated vs complete data.
- Helpful recovery prompts if auth/data issues occur.

4. Completion:
- User reaches a clear "I understand my month" endpoint.
- Snapshot is optionally saved.
- Next-step guidance appears to sustain the ritual loop and invite return usage.

## Visual Design Foundation

### Color System

SoundScope will use a Kanagawa-inspired dark theme optimized for calm late-night use, high legibility, and music-focused insight scanning.

Core palette:
- Background base: `#16161D` (sumi-ink)
- Surface: `#1F1F28`
- Elevated surface: `#2A2A37`
- Primary text: `#DCD7BA`
- Secondary text: `#C8C093`
- Primary accent: `#7E9CD8` (insight/action)
- Secondary accent: `#7FB4CA` (supporting highlights)
- Success: `#98BB6C`
- Warning: `#C0A36E`
- Error: `#C34043`
- Focus/interactive ring: `#7AA89F`

Semantic mapping:
- Primary CTA and key insight emphasis -> `#7E9CD8`
- "Guidance / next step" accents -> `#7FB4CA`
- Positive trend/delta -> `#98BB6C`
- Cautionary partial-data state -> `#C0A36E`
- Failure/auth error states -> `#C34043`

### Typography System

Typography should feel modern, confident, and easy to scan on mobile.

Type pairing:
- Heading font: `Sora` (clear personality for Wrapped and key metrics)
- Body/UI font: `IBM Plex Sans` (high readability for dense data labels and small metadata)

Type scale:
- H1: 32/38
- H2: 24/30
- H3: 20/26
- Title: 18/24
- Body: 16/24
- Secondary body: 14/20
- Caption/meta: 12/16

Usage rules:
- Keep paragraph lengths short and insight-first.
- Prioritize strong hierarchy for "reveal" cards and trend deltas.
- Use tabular numerals for metrics and rankings where available.

### Spacing & Layout Foundation

Layout should be mobile-first, fast to parse, and calm under late-night conditions.

Spacing system:
- Base unit: `8px`
- Tight cluster: 8
- Standard internal spacing: 16
- Section spacing: 24
- Major block spacing: 32

Layout structure:
- Single-column primary flow on phone.
- Card-based modular sections for Wrapped insights and guidance.
- Sticky top utility area for period context and key actions.
- Progressive disclosure: most important insight first, depth later.

Component rhythm:
- Card padding: 16-20
- Gap between cards: 12-16
- Touch targets: minimum 44px height
- Radius strategy: medium-large corners for calm, friendly surfaces

### Accessibility Considerations

- Maintain WCAG 2.1 AA contrast minimums for all text and controls.
- Validate all semantic colors against dark surfaces before final token lock.
- Do not rely on color alone for trend direction or state; pair with labels/icons.
- Keep clear focus-visible states on all interactive elements.
- Preserve readable font sizes on small screens (body minimum 16px in key flows).
- Ensure degraded/estimated data states are explicit, understandable, and actionable.

## Design Direction Decision

### Design Directions Explored

Eight design directions were explored through the HTML showcase, covering minimal, guided, playful, and data-dense approaches. Variations tested different hierarchy models, interaction density, and component emphasis while staying aligned to the Kanagawa-inspired visual foundation and mobile-first constraints.

### Chosen Direction

The selected direction is the data-dense path, centered on D6 Compare Split as the baseline. This direction emphasizes compact, high-information cards, side-by-side period comparison, and clear delta signaling to support quick insight extraction for repeat users.

### Design Rationale

A data-dense interaction style best matches the product goal of giving users control over their listening data and helping them make informed next-listen decisions. It supports fast scanning, stronger perceived value per session, and clearer month-over-month understanding without relying on novelty-only presentation.

### Implementation Approach

Implement D6 as the primary shell with:
- compact metric cards for key listening indicators,
- a high-priority compare block with directional deltas,
- behavior-linked guidance modules beneath core metrics,
- progressive disclosure to keep first-screen clarity while enabling deeper analysis.
No additional modifications are required for this phase.

## User Journey Flows

### Journey 1: First-Session Wrapped Reveal

Goal: Move from entry to meaningful perception-vs-reality insight in the fewest steps, then trigger one next action.

```mermaid
flowchart TD
  A[Open SoundScope] --> B{Has valid session?}
  B -- Yes --> D[Load latest monthly insight set]
  B -- No --> C[Connect Spotify]
  C --> C1{Auth success?}
  C1 -- No --> C2[Show clear recovery actions]
  C2 --> C
  C1 -- Yes --> D
  D --> E[Show top perception-vs-reality card first]
  E --> F{User chooses next action}
  F -- Save --> G[Save snapshot confirmation]
  F -- Compare --> H[Open compare picker]
  F -- Guidance --> I[Open next-listen recommendation]
  G --> J[Success endpoint: "I understand my month"]
  H --> J
  I --> J
```

### Journey 2: Degraded Data and Recovery Flow

Goal: Preserve trust when Spotify or data quality is incomplete.

```mermaid
flowchart TD
  A[User opens monthly report] --> B{Data complete?}
  B -- Yes --> C[Render standard insights]
  B -- No --> D[Render partial insights with explicit labels]
  D --> E[Explain what is estimated vs complete]
  E --> F[Offer retry and reconnect options]
  F --> G{Retry successful?}
  G -- Yes --> H[Upgrade to complete report]
  G -- No --> I[Keep usable fallback state]
  I --> J[Set expectation for next refresh]
  H --> K[Trust preserved through transparency]
  J --> K
```

### Journey 3: Snapshot Save and Compare Loop

Goal: Create a recurring monthly ritual and longitudinal clarity.

```mermaid
flowchart TD
  A[User finishes insight review] --> B[Tap Save Snapshot]
  B --> C{Save successful?}
  C -- No --> D[Show error + retry]
  D --> B
  C -- Yes --> E[Snapshot saved feedback]
  E --> F[Prompt compare with prior month]
  F --> G{Has previous snapshot?}
  G -- No --> H[Set reminder for next month]
  G -- Yes --> I[Open side-by-side compare]
  I --> J[Show directional deltas + explanation]
  J --> K[User identifies trend shift]
  K --> L[Accept suggested next-listen action]
```

### Journey Patterns

- Navigation pattern: one dominant action per step with progressive disclosure.
- Navigation pattern: first insight always appears before deep analytics.
- Decision pattern: binary decisions (continue/retry, save/skip, compare/skip) to reduce cognitive load.
- Decision pattern: explicit branch handling for no-data/partial-data/auth-failure states.
- Feedback pattern: immediate status confirmation for auth, loading, save, and compare actions.
- Feedback pattern: trust labels for estimated vs complete data in every degraded state.

### Flow Optimization Principles

- Minimize steps to first value by prioritizing instant Wrapped reveal after auth.
- Reduce cognitive load with compact data-dense cards and clear action hierarchy.
- Preserve trust through transparent state messaging and resilient recovery paths.
- Reinforce retention with low-friction snapshot save and compare prompts.
- Keep interactions mobile-first with touch-friendly controls and concise copy.

## Component Strategy

### Design System Components

Using Tailwind + shadcn/ui, SoundScope can directly use foundation components for most structural and interaction needs:
- Buttons, icon buttons, segmented controls, tabs
- Cards, separators, badges, tooltips
- Dialogs, sheets, drawers, popovers
- Toasts and inline status messaging
- Form controls (inputs, selects, toggles)
- Skeleton/loading placeholders
- Navigation primitives (top bar, bottom nav patterns)
- Empty/error state containers

These components cover general layout, controls, feedback, and accessibility baselines. They should be used as default primitives before introducing custom UI.

### Custom Components

### Perception vs Reality Reveal Card

**Purpose:** Deliver the defining "Wrapped moment" with immediate behavioral insight.  
**Usage:** First high-priority card after report load.  
**Anatomy:** Title, expected vs actual metric pair, delta highlight, concise interpretation line, next action CTA.  
**States:** loading, complete, partial-data, error, dismissed.  
**Variants:** compact (mobile feed), expanded (detail view).  
**Accessibility:** semantic heading, delta text not color-only, focusable CTA, SR-friendly metric labels.  
**Content Guidelines:** one core surprise per card; no multi-insight overload.  
**Interaction Behavior:** tap to expand context; swipe/next for additional reveal cards.

### Snapshot Compare Delta Matrix

**Purpose:** Show month-over-month movement quickly in data-dense format.  
**Usage:** Compare flow and return visits with >=2 snapshots.  
**Anatomy:** period selectors, metric rows, directional indicators, confidence tags, optional explanation row.  
**States:** loading, populated, no-prior-snapshot, partial-data, error.  
**Variants:** summary (top deltas), full matrix (all tracked metrics).  
**Accessibility:** table-like semantics, explicit delta labels ("up/down/stable"), keyboard period switching.  
**Content Guidelines:** prioritize 5-7 key metrics before deeper rows.  
**Interaction Behavior:** sticky selectors, quick metric focus, one-tap jump to recommendation.

### Next-Listen Guidance Module

**Purpose:** Convert insights into action with explainable recommendations.  
**Usage:** Appears below primary insight and after compare completion.  
**Anatomy:** recommendation title, confidence level, "because" explanation, action CTA (play/save/open).  
**States:** loading, ready, low-confidence fallback, unavailable.  
**Variants:** single recommendation, small stacked list.  
**Accessibility:** clear action labels, confidence text, non-ambiguous fallback messaging.  
**Content Guidelines:** always tie suggestion to observed behavior; avoid generic copy.  
**Interaction Behavior:** tap to accept suggestion; secondary action to view rationale details.

### Component Implementation Strategy

- Build all custom components on top of shadcn/ui primitives and shared design tokens.
- Standardize cross-component states: loading, complete, partial-data, error, empty.
- Enforce data-trust conventions: explicit estimated labels and recovery actions.
- Keep mobile-first constraints: compact layout, 44px minimum targets, short copy blocks.
- Reuse interaction patterns across components (single dominant CTA, progressive disclosure).
- Include accessibility acceptance checks in component definition-of-done.

### Implementation Roadmap

Phase 1 - Core Components:
- Perception vs Reality Reveal Card (critical first-session value)
- Next-Listen Guidance Module (critical actionability loop)
- Snapshot Save Confirmation Pattern (critical trust/feedback)

Phase 2 - Supporting Components:
- Snapshot Compare Delta Matrix (retention and longitudinal insight)
- Partial-Data Trust Banner (degraded-state resilience)
- Compare Period Picker (efficient multi-period exploration)

Phase 3 - Enhancement Components:
- Trend Narrative Block (higher-level interpretation)
- Insight Card Carousel/Stack Variants (presentation flexibility)
- Advanced metric drill-down rows (power-user depth)

## UX Consistency Patterns

### Button Hierarchy

**Primary Action**
- Use for one dominant action per screen (e.g., Connect Spotify, Save Snapshot, Compare Now, Try Next).
- Visual design: filled primary accent (`#7E9CD8`) with high contrast text.
- Behavior: exactly one primary button visible in critical flow sections.
- Mobile: full-width on core screens when action is decisive.

**Secondary Action**
- Use for supporting actions (e.g., View Details, Maybe Later).
- Visual design: tonal/outlined button on surface backgrounds.
- Behavior: never compete visually with primary action.

**Tertiary/Ghost Action**
- Use for low-priority utilities (dismiss, learn more, edit filter).
- Visual design: text/ghost style with clear focus-visible state.

**Destructive Action**
- Use only for irreversible actions (disconnect account, delete snapshot).
- Visual design: error semantic color (`#C34043`) with explicit confirmation step.

### Feedback Patterns

**Success**
- Trigger: snapshot saved, reconnect successful, compare completed.
- Pattern: inline confirmation + optional toast with concise outcome text.
- Timing: immediate and non-blocking.

**Warning / Partial Data**
- Trigger: estimated metrics, delayed upstream API data.
- Pattern: persistent inline banner (warning color `#C0A36E`) with "what this means" and "retry/reconnect" actions.
- Rule: always explain impact, never show raw warning without guidance.

**Error**
- Trigger: auth failure, save failure, load failure.
- Pattern: clear problem statement + recovery CTA + retry path.
- Rule: no dead-end error states.

**Info**
- Trigger: background refresh, recommendation confidence notes.
- Pattern: low-emphasis contextual hint near relevant component.

### Form Patterns

**When to Use**
- Authentication recovery, account settings, preference tuning, compare period selection.

**Validation**
- Prefer real-time lightweight validation for simple fields.
- On submit, summarize errors at top and inline at field level.
- Error copy must state fix, not only failure.

**Input Behavior**
- Use sensible defaults and preserved previous selections.
- Keep forms short; multi-step only when necessary.
- For mobile: large targets, proper keyboard types, and clear submit affordance.

**Accessibility**
- Programmatic labels, described-by error IDs, keyboard navigability, visible focus state.

### Navigation Patterns

**Primary Navigation**
- Mobile-first bottom navigation for top-level areas (Wrapped, Compare, Guidance, Profile).
- Keep 3-5 destinations max for cognitive clarity.

**In-Section Navigation**
- Use tabs/segmented controls for scoped data views (month range, metric grouping).
- Preserve selected context when navigating back.

**Progressive Disclosure**
- First screen: top perception-vs-reality insight and one next action.
- Deeper analytics exposed after core value is delivered.

**Recovery Navigation**
- On failure states, keep user anchored in current context with inline recovery actions instead of hard redirects.

### Additional Patterns

**Loading States**
- Use skeletons matching final layout for data cards and compare matrix.
- Show deterministic loading copy for long operations.

**Empty States**
- For no snapshot history, show clear first action ("Save your first snapshot").
- For no compare data, explain requirement and provide quick path to create eligibility.

**Modal and Overlay Patterns**
- Use sheets on mobile for short, focused tasks (period picker, quick filters).
- Use dialogs only for confirmations and high-risk actions.
- Never place critical system status only inside dismissible overlays.

**Search and Filtering**
- Keep filters lightweight and contextual (time period, mood band, genre cluster).
- Persist filter state per session.
- Provide immediate visible reset control.

**Design System Integration Rules**
- Build patterns from shadcn/ui primitives first; custom only for unique listening intelligence modules.
- Standardize states (`loading`, `complete`, `partial`, `empty`, `error`) across all major components.
- Enforce non-color cues for status and trend direction in all pattern implementations.

## Responsive Design & Accessibility

### Responsive Strategy

SoundScope uses a mobile-first responsive strategy where core value (Wrapped reveal, key deltas, next action) is optimized for small screens first, then progressively enhanced on larger screens.

Desktop strategy:
- Expand to multi-panel layouts for compare and analytics depth.
- Use additional width for side context (filters, period controls, trend explanations).
- Keep core action hierarchy identical to mobile to avoid mode-switch confusion.

Tablet strategy:
- Use touch-optimized two-column hybrid layouts where beneficial.
- Prioritize readable card density over maximum data packing.
- Preserve gesture-friendly interactions and large tap targets.

Mobile strategy:
- Single-column primary flow with strong vertical hierarchy.
- Bottom navigation for top-level areas.
- Compact, high-signal cards and progressive disclosure for deeper analysis.

### Breakpoint Strategy

Adopt standard mobile-first breakpoints with optional tuning based on real usage telemetry:

- Small mobile: `320px-479px`
- Mobile: `480px-767px`
- Tablet: `768px-1023px`
- Desktop: `1024px-1439px`
- Large desktop: `1440px+`

Layout adaptation rules:
- Below `768px`: single-column, full-width actions, simplified compare entry.
- `768px-1023px`: two-column selective sections, persistent contextual controls.
- `1024px+`: expanded compare matrix, side context panels, denser data presentation with maintained readability.

### Accessibility Strategy

Target compliance level: **WCAG 2.1 AA**.

Core requirements:
- Minimum contrast: `4.5:1` for normal text, `3:1` for large text/UI components.
- Full keyboard navigation for all actionable controls.
- Visible focus indicators on all interactive elements.
- Minimum touch target size `44x44px`.
- Semantic structure for cards, tables, and status messaging.
- Screen-reader-friendly labels for metrics, deltas, and confidence states.
- Non-color cues for trend direction and status (icon + text + color).

### Testing Strategy

Responsive testing:
- Test on representative real devices (small phone, large phone, tablet, desktop).
- Validate Chrome, Safari, Firefox, Edge on current evergreen versions.
- Test low-bandwidth and high-latency conditions for degraded-state UX clarity.

Accessibility testing:
- Automated checks (axe/Lighthouse) in CI and release gates.
- Manual keyboard-only testing across core flows.
- Screen reader checks (VoiceOver + NVDA baseline).
- Color vision deficiency simulation for trend/state readability.
- Validate partial-data and error-state messaging clarity for assistive tech users.

User testing:
- Include users with varied tech comfort and at least one assistive-technology user profile in validation rounds.
- Prioritize first-session auth + Wrapped reveal + snapshot save/compare in test scripts.

### Implementation Guidelines

Responsive implementation:
- Use mobile-first CSS with progressive min-width media queries.
- Prefer relative units (`rem`, `%`, `clamp`) over fixed pixel locks.
- Keep information hierarchy stable across breakpoints.
- Optimize heavy visuals and charts for performance and legibility.

Accessibility implementation:
- Use semantic HTML landmarks and heading order.
- Implement ARIA only where native semantics are insufficient.
- Ensure robust focus management for modals/sheets/dialogs.
- Provide skip links and logical tab order.
- Standardize accessible status patterns for loading, partial, error, and success states.
- Treat accessibility checks as definition-of-done criteria for all core components.
