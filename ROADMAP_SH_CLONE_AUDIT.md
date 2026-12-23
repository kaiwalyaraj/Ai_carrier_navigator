# Phase 1: Repository Audit & Transformation Plan
## Recreating the Core roadmap.sh Functional Experience in PathCraft

**Date:** October 2026  
**Status:** Audit Completed — Ready for Phase 2 Execution  
**Objective:** Transform the application into a pure, production-quality roadmap.sh feature clone. Eliminate the Constellation Canvas, AI career advisory, What-If switchboard, and secondary stakeholder dashboards. Focus entirely on hierarchical roadmap discovery, interactive flowcharts, topic resource deep-dives, and verified learning progress persistence.

---

## 1. Application Structure & Build System

### 1.1 Stack Overview
* **Frontend (`apps/web`):**
  * Next.js 15.2.1 (App Router, React 19, TypeScript 5.7, Tailwind CSS 3.4).
  * Icons: `lucide-react`. Motion: `framer-motion`. Canvas Confetti: `canvas-confetti`.
  * E2E Runner: `playwright` with headless MS Edge.
  * Styling: Executive Extej / Modular light palette (`#F8FAFC`, `#FFFFFF`, `#E2E8F0`, `#0F172A`).
* **Backend (`apps/api`):**
  * FastAPI (Python 3.14 / ASGI), Uvicorn.
  * Graph Engine: NetworkX 3.4 for Directed Acyclic Graph validation, topological sorting, and prerequisite resolution.
  * Persistence: SQLite database (`apps/api/data/career_navigator.db`) via `apps/api/data/db.py`.
  * Schemas: Pydantic V2 (`apps/api/core/models.py`).

---

## 2. Current Route Map vs. Target roadmap.sh Route Map

### 2.1 Existing Route Map
Currently, the frontend uses a single page (`apps/web/src/app/page.tsx`) with URL search parameters:
* `/?tab=canvas` — Constellation Canvas (To be completely eliminated)
* `/?tab=flowchart` — Roadmap Flowchart
* `/?tab=discover` — Bento Career Matrix
* `/?tab=courses` — Free OER Course Catalog
* `/?tab=counselor` — Counselor Cockpit (Out of scope)
* `/?tab=parent` — Parent Dashboard (Out of scope)
* `/?whatif=true` — 14-Elective Switchboard (Out of scope)
* `/?intake=true` — Curiosity Intake Modal (Out of scope)
* `/?mentor=true` — AI Mentor Chat Sheet (Out of scope)

### 2.2 Target Next.js Route Architecture
The application will transition to standard, deep-linkable Next.js App Router paths:
1. `/` or `/roadmaps`:
   * Public Roadmap Directory.
   * Search input + category filter tabs (Computer Science, Web Development, DevOps, AI/Data, etc.).
   * Roadmap cards: Title, description, difficulty badge, estimated duration, topic count, "Explore Roadmap" / "Start Learning" CTA.
2. `/roadmaps/[roadmapId]`:
   * Roadmap Overview Landing Page.
   * Header with Title, Description, Level, Duration, Version, Total Topics.
   * Prerequisite foundations summary and syllabus breakdown.
   * Primary CTA: "Start Learning" or "Resume Roadmap" linking to `/roadmaps/[roadmapId]/learn`.
3. `/roadmaps/[roadmapId]/learn`:
   * Interactive Hierarchical Roadmap Flowchart (The sole primary visualization).
   * Expandable/collapsible topic groups & branches.
   * Hierarchical ordered learning path with prerequisite connectors.
   * Topic nodes with status indicators (Completed, In Progress, Unvisited).
   * Pan, Zoom, Reset, and Fit-to-screen controls.
   * Roadmap search filter (highlighting matching nodes in the tree).
   * Accessible Mobile Outline / List alternative view toggle.
   * Selection of any topic opens the Topic Detail Drawer or routes to `/topics/[topicId]`.
4. `/roadmaps/[roadmapId]/topics/[topicId]`:
   * Topic Detail View (accessible via drawer or dedicated URL).
   * Overview & description ("What is it?").
   * Why it matters in this roadmap.
   * Prerequisites and related topics.
   * Curated free learning resources (Articles, Videos, Official Documentation, Tutorials).
   * Status action toggles: `Mark as Done` / `In Progress` / `Unmark`.
5. `/dashboard`:
   * Learner Progress Dashboard.
   * Active enrolled roadmaps with progress bars (% and completed/total topics).
   * Direct "Resume Learning" button for each active roadmap.
   * Empty state with "Explore Roadmaps" prompt for new learners.

---

## 3. Canonical Roadmap Data Model

In accordance with the specification, we will establish a single canonical roadmap data model across both Python backend and TypeScript frontend:

```mermaid
classDiagram
    class Roadmap {
        +string id
        +string slug
        +string title
        +string description
        +string category
        +string difficulty
        +string estimatedDuration
        +string version
        +string status
        +List~Topic~ topics
        +List~Branch~ branches
        +List~Relationship~ relationships
        +List~Resource~ resources
        +string createdAt
        +string updatedAt
    }

    class Topic {
        +string id
        +string slug
        +string title
        +string description
        +string branch
        +int order
        +string level
        +string status
        +List~string~ prerequisites
        +string estimatedDuration
        +List~Resource~ resources
        +string completionCriteria
    }

    class Resource {
        +string id
        +string title
        +string url
        +string type
        +string provider
        +string description
        +string verifiedAt
    }

    class Relationship {
        +string sourceId
        +string targetId
        +string type
        +bool required
        +int order
    }

    class UserRoadmapProgress {
        +string userId
        +string roadmapId
        +string topicId
        +string status
        +string completedAt
        +string updatedAt
    }

    Roadmap "1" *-- "many" Topic
    Roadmap "1" *-- "many" Relationship
    Topic "1" *-- "many" Resource
    UserRoadmapProgress --> Topic
    UserRoadmapProgress --> Roadmap
```

### Graph Validation Rules
* **No cycles:** Graph must be strictly a Directed Acyclic Graph (`nx.is_directed_acyclic_graph == True`).
* **No orphaned topics:** All required topics must connect to a root or parent topic.
* **Stable IDs:** Node IDs must be deterministic and slug-friendly.
* **No invalid foreign keys:** Every prerequisite relationship target must exist in the roadmap's topic set.

---

## 4. Constellation Canvas Removal Plan

The Constellation Canvas and its related code will be removed:

| File / Component | Action | Reason |
| :--- | :--- | :--- |
| `apps/web/src/components/canvas/ConstellationCanvas.tsx` | **DELETE** | Constellation Canvas is explicitly removed from product. |
| `apps/web/src/components/ViewSwitcher.tsx` | **DELETE / REPLACE** | No canvas/flowchart toggle; flowchart is the sole visualization. |
| References to `canvas` tab in `Sidebar.tsx`, `page.tsx` | **REMOVE** | Clean up navigation links and state. |
| Force-directed / SVG coordinate logic in backend | **PRUNE** | Backend focuses solely on hierarchical roadmap trees and prerequisite ordering. |

---

## 5. Out-of-Scope Feature Removal / Exclusion Plan

The following features from AI Career Navigator will be excluded or removed from the user interface:

1. **Curiosity Intake Modal (`CuriosityIntakeModal.tsx`):**
   * Exclude from UI. Roadmaps are discovered through the `/roadmaps` directory with search and category filters.
2. **What-If Switchboard (`WhatIfSwitchboard.tsx`):**
   * Exclude from UI. Elective-based academic simulation is out of scope.
3. **Contextual AI Mentor Chat (`MentorChatSheet.tsx`):**
   * Exclude from UI. Roadmap.sh does not feature an AI chat assistant.
4. **Stakeholder Dashboards (`CounselorCockpit.tsx`, `ParentDashboard.tsx`):**
   * Exclude from UI. Roadmaps are learner-facing. Replaced by learner `/dashboard`.
5. **Skill-Gap Inference / Salary Predictors:**
   * Remove salary bands, 10-year growth percentages, and automation risk metrics from roadmap views. Focus on structured learning topics, descriptions, and learning resources.

---

## 6. Roadmap.sh Feature Gap Analysis

| Required roadmap.sh Feature | Current State | Required Work |
| :--- | :--- | :--- |
| **Public Roadmap Directory (`/roadmaps`)** | Partially represented by `BentoMatrixView` | Transform into dedicated `/roadmaps` directory with category filters, difficulty, duration, and topic counts. |
| **Roadmap Landing / Overview (`/roadmaps/[id]`)** | Missing | Create dedicated overview page with syllabus summary, duration, and Start/Continue CTA. |
| **Hierarchical Flowchart (`/roadmaps/[id]/learn`)** | Partially represented by `RoadmapFlowchart` | Upgrade to full-screen interactive hierarchical flowchart with pan, zoom (+/- / reset), search filter, expandable branches, and mobile outline mode. |
| **Topic Detail Drawer (`/topics/[id]`)** | Partially represented by `ResourceDrawer` | Align fields to Canonical Model: Overview, Why it matters, Prerequisites, Free verified resources (Docs, Videos, Articles), and status toggles. |
| **Learning Progress Persistence** | SQLite table exists | Adapt SQLite table to canonical `user_roadmap_progress` (userId, roadmapId, topicId, status, completedAt). |
| **Learner Dashboard (`/dashboard`)** | Missing | Create `/dashboard` showing active enrolled roadmaps, progress percentage, completed topics count, and resume buttons. |
| **Mobile Outline Alternative** | Missing | Build clean accessible vertical accordion/outline view for mobile viewports. |

---

## 7. Phased Implementation Checklist

- [x] **Phase 1: Repository Audit & Transformation Plan** (Complete)
- [x] **Phase 2: Eliminate Constellation Canvas & Out-of-Scope UI** (Complete)
  - Delete `ConstellationCanvas.tsx` and obsolete toggle components.
  - Remove canvas, mentor, curiosity, what-if, counselor, and parent views from the application shell.
  - Verify clean TypeScript compilation (`tsc --noEmit`).
- [x] **Phase 3: Canonical Data Model & Backend API** (Complete)
  - Define canonical `Roadmap`, `Topic`, `Resource`, `Relationship`, and `UserRoadmapProgress` schemas in `apps/api/core/models.py`.
  - Update `apps/api/data/db.py` to persist roadmap enrollment and topic progress.
  - Seed canonical roadmaps (Full-Stack Developer, Frontend Developer, Backend Developer, DevOps / Cloud, AI / Machine Learning, Computer Science Foundations).
  - Add API endpoints: `GET /api/v1/roadmaps`, `GET /api/v1/roadmaps/{id}`, `GET /api/v1/roadmaps/{id}/topics/{topicId}`, `POST /api/v1/progress/toggle`, `GET /api/v1/progress/{userId}`.
  - Verify backend tests pass (`pytest` 33/33).
- [x] **Phase 4: Roadmap Directory & Roadmap Overview Pages** (Complete)
  - Implement `/roadmaps` directory with search input and category filter tabs.
  - Implement `/roadmaps/[id]` overview landing page with syllabus metadata and "Start Learning" CTA.
- [x] **Phase 5: Interactive Hierarchical Roadmap Flowchart & Mobile Outline** (Complete)
  - Build hierarchical flowchart in `/roadmaps/[id]/learn` with pan, zoom (+, -, fit, reset), branch expand/collapse, topic search, and progress badges.
  - Build accessible mobile outline/list alternative.
- [x] **Phase 6: Topic Detail Drawer & Verified Learning Resources** (Complete)
  - Implement Topic Drawer with Overview, Why it Matters, Prerequisites, verified free resources (Docs, Videos, Tutorials), and "Mark as Done" action.
- [x] **Phase 7: Learner Progress Dashboard** (Complete)
  - Implement `/dashboard` with enrolled roadmaps, progress bars, and resume actions.
- [x] **Phase 8: Accessibility, Responsiveness & Visual Polish** (Complete)
  - Verify mobile (375px), tablet (768px), and desktop (1440px).
  - Verify keyboard accessibility and focus management.
- [x] **Phase 9: Comprehensive Automated Test Suite & Release Gate** (Complete)
  - Run pytest backend test suite (33 / 33 passed).
  - Run frontend lint, typecheck, and production build (clean 118 kB bundle).
  - Run Playwright E2E suite validating directory, overview, flowchart, topic completion, persistence, and dashboard (21 / 21 assertions passed).
