---
stepsCompleted: [1, 2, 3, 4, 5, 6]
status: complete
inputDocuments: ["user-provided-spec (command arguments)"]
date: 2026-02-13
author: Pedroid
---

# Product Brief: SoundScope

## Executive Summary

SoundScope is a mobile-first web application that connects to Spotify to reveal the gap between what users *think* they listen to and what they *actually* listen to. It provides continuous monthly insights — a "Spotify Wrapped" that runs every month — combined with deep analytics that expose real listening patterns, trends, and behavioral shifts over time.

Unlike existing tools (Spotify Wrapped, stats.fm, Receiptify) that offer static, generic, or novelty-level stats, SoundScope is designed to adapt its analysis to each individual user, learning their patterns and becoming a personal music intelligence system. The long-term vision includes AI/LLM-powered features that transform the app into a conversational music counselor — capable of explaining trends, predicting what you'll listen to next, and spotting emerging artists before they blow up.

The MVP focuses on two core experiences: a polished Monthly Wrapped report and the perception-vs-reality reveal that makes listening habits tangible and surprising.

---

## Core Vision

### Problem Statement

Music listeners have no continuous, personalized window into their actual listening behavior. Spotify Wrapped arrives once a year and delivers entertainment, not insight — often surprising users with patterns they were unaware of all year. Third-party tools like stats.fm and Receiptify provide raw numbers but no interpretation, no personalization, and no continuity over time. Users are left blind to how their taste evolves month-to-month and unable to understand *why* their listening shifts.

### Problem Impact

- Users discover listening surprises only at year-end, when it's too late to be actionable
- No tool adapts its analysis to individual musical identity — all treat users identically
- Data-driven music enthusiasts have no way to track, compare, or interpret their listening evolution
- The rich behavioral data Spotify collects is inaccessible for personal insight

### Why Existing Solutions Fall Short

- **Spotify Wrapped**: Annual, shallow, entertainment-focused — no ongoing awareness
- **stats.fm / Last.fm**: Generic dashboards, static stats, no learning or adaptation
- **Receiptify / novelty tools**: One-off gimmicks with no analytical depth or continuity
- **All of the above**: None bridge the gap between perceived and actual listening behavior; none evolve with the user

### Proposed Solution

SoundScope delivers a monthly "Wrapped-style" report covering the last 30 days — top tracks, artists, genres, mood analysis via audio features, and a templated summary sentence. Beyond the report, a deep analytics dashboard exposes trends across time ranges, playlist fingerprints, and library analysis. Snapshots can be saved and compared month-over-month, creating a personal listening history that Spotify itself doesn't provide.

The architecture is designed as a foundation for future AI/LLM capabilities: natural language summaries, conversational data exploration, predictive recommendations, and trend detection — transforming SoundScope from a dashboard into a personal music counselor that knows you.

### Key Differentiators

1. **Perception vs. Reality**: Core experience designed around revealing what you actually listen to versus what you think you listen to
2. **Continuous Insight**: Monthly cadence replaces the annual Wrapped surprise with ongoing awareness
3. **Adaptive Analysis**: Analysis depth adapts to individual listening patterns rather than showing generic stats
4. **AI-Ready Foundation**: Architecture designed from day one to support LLM-powered conversational insight, predictions, and emerging trend detection
5. **Personal Evolution Tracking**: Snapshot comparison creates a longitudinal view of musical identity that no other tool offers

## Target Users

### Primary Users

**Persona: "The Eclectic Explorer"**

**Profile:** A music-obsessed listener who refuses to be defined by a single genre. They believe "good music is good, no matter what kind it is" and pride themselves on having diverse taste. They're data-curious — not necessarily a data scientist, but someone who finds genuine pleasure in understanding patterns and discovering truths about their own behavior.

**Demographics & Context:**
- Active Spotify user with a diverse, cross-genre library
- Tech-comfortable (intermediate+), enjoys well-crafted digital tools
- Listens daily — music is a constant companion, not background noise
- Likely curates playlists but doesn't obsess over organization

**Problem Experience:**
- Gets surprised every December by Spotify Wrapped — "Wait, I listened to *that* much jazz this month?"
- Has no way to track how their eclectic taste actually distributes across genres, moods, and energy levels
- Uses stats.fm or similar tools occasionally but finds them generic and shallow — they show *what* but never *why* or *so what*
- Feels a gap between their musical identity ("I listen to everything") and their actual patterns

**Motivations:**
- Self-awareness: Wants to truly understand their listening behavior, not just assume
- Discovery: Uses data as a lens to find blind spots and new directions
- Evolution: Wants to watch their taste shift over time, not just see a snapshot

**Success Vision:**
- Opens SoundScope daily as a ritual — checking mood patterns, recent shifts, trending genres
- Every month, the Wrapped report reveals something they didn't expect
- Over time, builds a personal musical timeline they can scroll through and compare
- Eventually, SoundScope *knows* them well enough to say "you're drifting toward more acoustic stuff this month — here's what you might like"

### Secondary Users

N/A for MVP. Future iterations will introduce social features enabling users to share insights and compare listening profiles, which may attract more casual listeners through viral exposure.

### User Journey

1. **Discovery:** Finds SoundScope through music communities, Reddit, Twitter/X, or word-of-mouth from fellow music nerds. The pitch "see the gap between what you think you listen to and what you actually listen to" hooks them instantly.

2. **Onboarding:** Logs in with Spotify (one tap). Immediately sees their first Monthly Wrapped — no setup, no configuration. Data speaks from minute one.

3. **First "Aha!" Moment:** The perception-vs-reality reveal. They see their top genres ranked and realize jazz took 30% of their month when they thought it was maybe 10%. "I had no idea." This is the hook.

4. **Core Usage (Daily):** Checks the dashboard as a daily ritual — recent listening patterns, mood shifts, energy trends. Dips into deep analytics when curious about specific patterns.

5. **Monthly Ritual:** When the new Monthly Wrapped drops, it's an event. They compare it to last month's snapshot. "My energy score went up 15% — was that the gym playlist?" The comparison creates a personal narrative.

6. **Long-term (Retention):** The longitudinal data becomes irreplaceable. After 3-6 months of snapshots, SoundScope is the only place that holds their musical evolution story. Switching cost is the data itself.

## Success Metrics

### User Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Daily Active Engagement | User opens app 5+ days/week | App open events per user per week |
| Monthly Insight Discovery | 3+ "I didn't know that" data points per Monthly Wrapped | Unique insight cards rendered per report |
| Snapshot Adoption | 80%+ of active users save at least 1 snapshot within first 2 months | Snapshot creation rate vs active user base |
| Snapshot Comparison | 50%+ of users with 2+ snapshots use the compare feature | Compare feature usage rate |
| Perception-vs-Reality Engagement | Core differentiator is viewed on every Monthly Wrapped session | View rate of perception-gap insights |

### Business Objectives

Since SoundScope is currently a passion/side project with no monetization plans, business objectives focus on product-market fit signals and foundation for future growth:

- **User Retention**: 60%+ monthly retention after first 3 months (users who return and engage)
- **Organic Growth Readiness**: Architecture and UX quality sufficient to support viral sharing when social features launch
- **AI-Ready Data**: Sufficient snapshot and listening data accumulated per user to power future ML/LLM features
- **Technical Sustainability**: Infrastructure costs stay within side-project budget (scale-to-zero, no idle costs)

### Key Performance Indicators

| KPI | Target | Why It Matters |
|-----|--------|----------------|
| API p95 Latency (cached) | < 300ms | Fast = trustworthy. Slow kills the daily ritual |
| Spotify Rate Limit Hit Rate | < 5% of requests | Resilience = reliability. Broken API = broken trust |
| Cache Hit Ratio | > 70% | Reduces Spotify dependency, improves speed |
| Monthly Wrapped Generation Success | > 99% | The core feature must never fail |
| Token Refresh Success Rate | > 99.5% | Silent auth = seamless UX |
| Snapshot Save/Load Reliability | 100% | User data is sacred — zero tolerance for data loss |

## MVP Scope

### Core Features

**FR1 — Authentication**
- "Login with Spotify" via OAuth Authorization Code + PKCE
- Secure token storage (server-side only), automatic refresh
- Session management via httpOnly secure cookies
- Logout and scope visibility

**FR2 — Monthly Wrapped (Last 30 Days)**
- Top tracks (ranked)
- Top artists (ranked)
- Top genres (derived from artists)
- Listening streak / most active day (approximate via recently played)
- Mood summary using audio features averages (energy, valence, danceability, acousticness, instrumentalness, tempo)
- Audio features distribution visualization
- "Your month in one sentence" (templated, deterministic)
- Clear labeling of estimates vs exact metrics

**FR4 — Snapshots (Save + Compare)**
- Save current Monthly Wrapped as a snapshot (stats JSON + metadata)
- Browse past snapshots with month labels
- Simplified delta view: side-by-side comparison of two snapshots with directional indicators (up/down/stable)

**Infrastructure & NFRs (MVP)**
- Fastify backend on Google Cloud Run (scale-to-zero)
- Next.js frontend on Vercel
- Supabase Postgres with RLS policies
- In-memory TTL cache (Redis-ready design)
- Spotify rate limit handling (429 backoff + retry)
- Structured logging (pino) with request IDs
- Health endpoint

### Out of Scope for MVP

| Feature | Rationale | Target Phase |
|---------|-----------|--------------|
| FR3 — Deep Stats Dashboard | Rich analytics (radar charts, playlist fingerprints, library analysis, trend comparison) adds significant API and UI complexity. Monthly Wrapped already delivers audio feature insights. | v1.1 |
| FR5 — Recommendations | Depends on accumulated user data for meaningful seeds. "Try this next" is more powerful after 2-3 months of snapshots. | v1.2 |
| Opt-in listening tracking | Data pipeline for storing recently played events in Supabase. Tables will be schema-ready but ingestion won't be built. | v1.1 |
| AI/LLM features | Natural language summaries, conversational exploration, predictive analysis. Requires data foundation and model integration. | v2.0 |
| Social features | Sharing insights, comparing with friends, community leaderboards. | v2.0+ |
| Advanced snapshot visualization | Rich charts and graphs in delta view. MVP uses simple directional indicators. | v1.1 |
| Redis caching | Start with in-memory TTL. Swap to Upstash/managed Redis when traffic justifies. | When needed |

### MVP Success Criteria

The MVP is validated when:
1. A user can login, see their Monthly Wrapped, and react with "I didn't know that" — the perception-vs-reality moment works
2. Users return daily to check patterns (5+ days/week active engagement)
3. 80%+ of active users save at least one snapshot within their first 2 months
4. Users with 2+ snapshots use the comparison feature (50%+ adoption)
5. Technical baseline met: p95 < 300ms cached, zero data loss on snapshots, 99%+ Monthly Wrapped generation success

### Future Vision

**v1.1 — Deep Analytics**
- Full Deep Stats Dashboard (FR3): radar charts, playlist fingerprints, library analysis
- Trend comparison across Spotify time ranges (short/medium/long term)
- Opt-in listening event tracking for precision data
- Rich snapshot comparison visualizations

**v1.2 — Smart Discovery**
- Recommendations engine (FR5) using accumulated listening seeds + target audio features
- "Try this next" playlist previews
- Emerging artist detection based on trend trajectory

**v2.0 — The Music Counselor**
- AI/LLM-powered natural language insights ("You shifted toward acoustic indie this month, likely influenced by...")
- Conversational data exploration ("Why did my energy score drop in February?")
- Predictive analysis: what you'll listen to next based on your trend trajectory
- Emerging genre/artist spotting before they break mainstream

**v2.0+ — Social & Community**
- Share monthly wrapped cards
- Compare profiles with friends
- Community listening trends and leaderboards
- Collaborative playlist insights
