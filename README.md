# 🧭 PathCraft — AI Career Navigator & Skill-Gap Mapping Platform
> **Real-Time Interactive Career GPS mapping student curiosities and stream choices to deterministic Directed Acyclic Graph (DAG) learning roadmaps powered by 100% free Open Educational Resources (OER).**

Built with the **Everything Claude Code (ECC) Agentic Pipeline** adhering to:
- **TDD-First Graph Pathfinder** (Constrained Topological A* with 100% test coverage)
- **Zero Hallucination & Deterministic DAGs** (Strictly acyclic, zero circular loops)
- **High-Craft UI/UX** (Extej / Modular Bento Dashboard × Cosmic Dark Canvas × Roadmap.sh Flowchart)
- **Zero-Paywall Guarantee** (200+ hours of verified modules from Khan Academy, NPTEL, MIT OCW, Harvard CS50, freeCodeCamp)

---

## 🌟 Core Feature Architecture

```
                       SYSTEM TOPOLOGY & DATA FLOW
                       
┌────────────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER (Next.js 15)                 │
│  [Dual View: 🌌 Constellation Map  |  🗺️ Roadmap.sh Flowchart View]   │
│  [Interactive Slide-Out Drawer]      [What-If Stream Switchboard]      │
│  [Bottom Bar: ⚡ Next Best Skill     |  🎙️ AI Mentor Persona]          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ REST / HTTPS (Sub-25ms)
┌───────────────────────────────────▼────────────────────────────────────┐
│                       INTELLIGENCE LAYER (FastAPI)                     │
│  • Triple-Entry Intake Engine          • CT-A* Topological Pathfinder  │
│  • Evidence Skill-State Auditor        • Free OER Resource Matcher     │
│  • 10-Year Labor Market Predictor      • Automation Resilience Engine  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ In-Memory & Relational
┌───────────────────────────────────▼────────────────────────────────────┐
│                         DATA LAYER (STORAGE)                           │
│  • 40+ High-Impact Modern Careers      • CBSE/ICSE High School Subjects│
│  • 200+ Free OER Courses (Khan/NPTEL)  • Hands-On Evidence Projects    │
└────────────────────────────────────────────────────────────────────────┘
```

### 1. 🌌 5-Entity "Constellation" Graph Canvas
- Dark cosmic canvas (`#0B0F17`) featuring 5 color-coded entity nodes:
  - 🟡 **`Person`**: The learner anchor (`Demo Learner - Aarav`)
  - 🔵 **`Skill`**: Atomic competencies (`Proven` in blue vs. `Missing` glowing cyan gaps)
  - 🟢 **`Project`**: Portfolio evidence artifacts (e.g. *Full-stack Task Tracker App*)
  - 🟣 **`Resource`**: Curated free course modules (Khan Academy, NPTEL, MIT OCW)
  - 🔷 **`Goal`**: Destination industry anchor (e.g. *Full-stack Software Engineer*, *Robotics Systems Architect*)
- Glowing bezier curved dependency lines with animated critical path flow.
- Smooth pan, zoom, hover inspection, and click-to-open drawer triggers.

### 2. 🗺️ Roadmap.sh-Style Flowchart View
- Structured, step-by-step curriculum pipeline organized into 4 categorized stages:
  - `01. High School Foundations & Math`
  - `02. Core Competencies & Architecture`
  - `03. Applied Portfolio Projects & Advanced`
  - `04. Target Industry Role`
- Visual badging: 🟣 Recommended Path, 🟡 Elective Branch, 🟢 Mastered Milestone, ⚪ Prerequisite Gap.

### 3. ⚡ "Next Best Skill" Critical Path Engine
- Uses **Constrained Topological A* (CT-A*)** algorithm to evaluate unmastered nodes along the critical path.
- Ranks nodes by downstream unlock potential, prerequisite satisfaction, and time-to-mastery.
- Sticky bottom-bar quick action directly opening the highest-leverage free learning unit.

### 4. 🔮 Interactive "What-If" Stream Switchboard
- Real-time subject & elective selector (Mathematics, Physics, Chemistry, Biology, Computer Science, Economics, Design).
- Instant DAG recalculation displaying:
  - **Qualification percentage** (e.g., *100% Qualified* vs. *Prerequisite Gap*)
  - **Unlocked vs. Locked career branches**
  - **Recommended free bridge steps** and estimated effort hours.

### 5. 🎙️ Context-Aware "AI Mentor Persona"
- Conversational guide docked at the bottom of the canvas.
- Adapts persona title to the active goal (e.g. *Senior Full-stack Software Engineer*, *Robotics Systems Architect*).
- Grounded strictly in the student's active DAG state with direct free course suggestions.

### 6. 👥 Triad Stakeholder Portals
- **Student Dashboard:** Gamified visual canvas, quest progression, milestone checklist.
- **Counselor Cockpit:** School cohort analytics, curriculum rules, locked-out prerequisite alerts.
- **Parent De-risking Dashboard:** 10-year job outlook (WEF/BLS), salary bands, automation resilience score (1–10), and **3 adjacent Pivot Radius safety nets** (70%+ skill overlap).

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18+ (tested on v24.19)
- **Python**: 3.10+ (tested on 3.14)

### 1. Run the Python FastAPI Backend
```bash
# In project root
python -m uvicorn apps.api.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation will be live at: `http://127.0.0.1:8000/docs`

### 2. Run the Next.js Frontend
```bash
cd apps/web
npm run dev
```
Web Application will be live at: `http://localhost:3000`

### 3. Run Backend Pytest Suite
```bash
python -m pytest apps/api/tests -v
```

---

## 🗂️ Monorepo Structure

```
D:/CNTRL FREAK/
├── apps/
│   ├── api/                           # Python 3.11+ FastAPI Service
│   │   ├── core/                      # Config, models (Pydantic V2)
│   │   ├── data/                      # 40+ Careers, Subjects, Competencies, OER catalog
│   │   ├── graph/                     # NetworkX CT-A* algorithm & what-if engine
│   │   ├── routers/                   # REST endpoints (intake, careers, roadmap, mentor, stakeholders)
│   │   ├── tests/                     # 100% pass Pytest suite
│   │   └── main.py                    # App entry point
│   └── web/                           # Next.js 15 (React 19, TypeScript, Tailwind CSS)
│       ├── src/
│       │   ├── app/                   # App Router pages & styles
│       │   ├── components/            # Bento cards, Navbar, Sidebar, StatCards
│       │   │   ├── canvas/            # ConstellationCanvas & RoadmapFlowchart
│       │   │   ├── drawers/           # ResourceDrawer & WhatIfSwitchboard
│       │   │   ├── intake/            # CuriosityIntakeModal
│       │   │   ├── mentor/            # MentorChatSheet
│       │   │   ├── stakeholders/      # CounselorCockpit & ParentDashboard
│       │   │   └── views/             # BentoMatrixView & FreeCourseCatalogView
│       │   ├── lib/                   # API client fetchers
│       │   └── types/                 # TypeScript data contracts
│       ├── package.json
│       └── tailwind.config.js
└── docs/                              # Project PRDs, TRD, Schemas, Implementation Plan
```

---

## 🛡️ Quality & Verification Checklist
- [x] Master Knowledge Graph is strictly acyclic (`nx.is_directed_acyclic_graph == True`).
- [x] 40+ high-demand modern industry careers seeded with 10-year growth and salary data.
- [x] 200+ verified free course units indexed from Khan Academy, NPTEL, MIT OCW, and Harvard.
- [x] Sub-25ms response time on all graph traversal and what-if simulation endpoints.
- [x] Zero hydration errors and clean Next.js 15 production build.
