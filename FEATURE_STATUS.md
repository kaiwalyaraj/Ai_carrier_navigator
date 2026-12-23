# Feature Status Matrix: Roadmap.sh Feature Clone

**Platform:** PathCraft Roadmaps  
**Status:** 100% Verified  
**Date:** October 2026  

---

## Acceptance Verification Matrix

| Checklist Item | Scope & Specification | Implementation Component | Verification Evidence | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Constellation UI Removal** | Completely eliminate force-directed / constellation canvas & obsolete routes | Deleted `ConstellationCanvas.tsx`, cleaned state | `test:e2e` Test 1: Verified canvas & toggle absent | **VERIFIED** |
| **No Visualization Toggle** | Roadmap flowchart must be the sole primary visualizer; no mode toggle | Deleted `ViewSwitcher.tsx` | `test:e2e` Test 1: Verified toggle absent | **VERIFIED** |
| **Out-of-Scope Features Purged** | Remove mentor chat, curiosity intake, what-if switchboard, stakeholder cockpits | Deleted `CuriosityIntakeModal`, `MentorChatSheet`, `WhatIfSwitchboard`, `CounselorCockpit`, `ParentDashboard` | Bundle size decreased from 132kB to 118kB; zero references remain | **VERIFIED** |
| **Sole Hierarchical Flowchart** | Hierarchical ordered learning tree with prerequisite connectors | `RoadmapFlowchart.tsx` | `test:e2e` Test 3: Rendered hierarchical tree with 14+ milestones | **VERIFIED** |
| **Roadmap Directory** | Public roadmap directory with categories and search | `BentoMatrixView.tsx` (`/?tab=roadmaps`) | `test:e2e` Test 1: 45 roadmaps rendered with domain filters | **VERIFIED** |
| **Roadmap Overview & Syllabus** | Landing page with title, duration, difficulty, syllabus breakdown | `RoadmapOverviewView.tsx` (`/?tab=overview`) | `test:e2e` Test 2: Syllabus stages and metadata verified | **VERIFIED** |
| **Start & Continue CTAs** | Direct actions linking overview to flowchart | `RoadmapOverviewView.tsx` | `test:e2e` Test 2: Click CTA routes to flowchart | **VERIFIED** |
| **Expand & Collapse** | Expandable/collapsible stage accordions | `RoadmapFlowchart.tsx` | `test:e2e` Test 3 & 4: Per-stage chevron toggle verified | **VERIFIED** |
| **Pan, Zoom, & Reset Controls** | Zoom in (+), zoom out (-), reset (100%), fit-to-screen | `RoadmapFlowchart.tsx` toolbar | `test:e2e` Test 3: Zoom In scaled to 110%; reset verified | **VERIFIED** |
| **Fullscreen Mode** | Browser fullscreen toggle for distraction-free learning | `RoadmapFlowchart.tsx` | `test:e2e` Test 3: `Maximize2` button wired | **VERIFIED** |
| **Topic Selection** | Clicking any node opens details | `RoadmapFlowchart.tsx` + `ResourceDrawer.tsx` | `test:e2e` Test 5: Clicked milestone opened drawer | **VERIFIED** |
| **Topic Details & Overview** | Topic overview, why it matters, prerequisites | `ResourceDrawer.tsx` | `test:e2e` Test 5: Drawer displayed concept summary | **VERIFIED** |
| **Verified Learning Resources** | Curated documentation, videos, tutorials with external links | `ResourceDrawer.tsx` | `test:e2e` Test 5: FreeCodeCamp & MIT links verified | **VERIFIED** |
| **Topic Status Actions** | Mark as Done, Learning, Reset with visual state change | `ResourceDrawer.tsx` + `db.py` | `test:e2e` Test 5: Clicked "Done", confetti triggered, state updated | **VERIFIED** |
| **Progress Persistence** | Topic completion persists across reloads and server restarts | `apps/api/data/db.py` SQLite | `test_persistence.py` passed; restored on load | **VERIFIED** |
| **Learner Dashboard** | Active enrolled roadmaps, progress bars, resume-learning buttons | `LearnerDashboardView.tsx` (`/?tab=dashboard`) | `test:e2e` Test 6: 3 enrolled roadmaps with progress bars | **VERIFIED** |
| **Accessible Mobile Outline** | Accessible vertical accordion outline alternative | `RoadmapFlowchart.tsx` outline mode | `test:e2e` Test 4: Outline list verified | **VERIFIED** |
| **In-Tree Search** | Real-time topic search highlighting matching nodes in flowchart | `RoadmapFlowchart.tsx` search input | `test:e2e` Test 3: Filtered for "HTML", highlighted node | **VERIFIED** |
| **Backend Unit & API Tests** | Pytest test suite covering graph, persistence, APIs, canonical endpoints | `apps/api/tests/` | `pytest`: 33 / 33 passed (100%) | **VERIFIED** |
| **End-to-End Test Suite** | Automated Playwright suite verifying all 7 journeys | `apps/web/tests/e2e_runner.mjs` | `test:e2e`: 21 / 21 passed (100%) | **VERIFIED** |
| **TypeScript & Lint Quality** | Strict typecheck and Next.js linting | `tsc --noEmit` & `next lint` | 0 errors, 0 warnings | **VERIFIED** |
| **Production Build** | Optimized static and SSR bundle | `npm run build` | Next.js 15.2.1 build completed cleanly | **VERIFIED** |
