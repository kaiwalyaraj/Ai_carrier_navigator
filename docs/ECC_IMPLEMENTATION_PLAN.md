# ECC Multi-Agent Implementation Plan
## AI Career Navigator — Trajectory & Skill-Gap Mapping Platform

**Operating Framework:** Everything Claude Code (ECC) Agentic Engineering Pipeline  
**Execution Mode:** Multi-Agent Squad with Quality Gating (Gate 1: Architecture $\to$ Gate 2: Implementation & Review $\to$ Gate 3: Verification)  
**Methodology:** TDD-First (Test-Driven Development) • Zero Hallucination • High-Craft Frontend Polish  

---

## 1. ECC Agent Squad Composition & Roles

To build this platform at **maximum potential**, we deploy specialized ECC agent personas across dedicated functional domains:

```
┌────────────────────────────────────────────────────────────────────────┐
│                  ORCHESTRATION LEAD (Agentic Engineer)                 │
│         Orchestrates work units, manages merge gates & DAG tasks       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
    ┌───────────────────────────────┼───────────────────────────────┐
    ▼                               ▼                               ▼
[ BACKEND & DATA SQUAD ]   [ FRONTEND & CANVAS SQUAD ]     [ QUALITY & SAFETY ]
• code-architect           • react-reviewer                • security-reviewer
• database-reviewer        • emil-design-eng (Taste)       • performance-optimizer
• python-reviewer          • a11y-architect                • verification-loop
• tdd-guide                • typescript-reviewer           • pr-test-analyzer
```

| Agent Persona | Focus Area in this Project | Key Deliverable |
| :--- | :--- | :--- |
| **`code-architect`** | System topology, folder contracts, and API interface boundaries. | Clean monorepo structure (`apps/web`, `apps/api`, `packages/graph-core`). |
| **`database-reviewer`** | PostgreSQL 16 schema, pgvector indexing, Neo4j ontology integrity. | Migrations, HNSW vector indexes, and zero-N+1 query designs. |
| **`tdd-guide`** | Enforces test-first development for pathfinding & graph logic. | 100% test coverage on the Constrained Topological A* (CT-A*) engine. |
| **`fastapi-reviewer`** | Async FastAPI endpoints, Pydantic V2 validation, WebSocket feeds. | Sub-25ms response endpoints with robust error propagation. |
| **`react-reviewer`** | Next.js 15 App Router, React 19 server/client boundaries, React Flow. | Zero hydration errors, buttery 60fps pan/zoom canvas physics. |
| **`emil-design-eng`** | Visual craft, typography hierarchy, micro-interactions, layout pacing. | Exact translation of Extej/Modular bento grid & dark cosmic theme. |
| **`security-reviewer`** | Data governance, minor privacy, API rate limiting, sanitization. | COPPA/FERPA compliance, JWT auth, and prompt injection defense. |

---

## 2. The 4-Phase ECC Pipeline (orch-add-feature Engine)

```
PHASE 0: Grounding & Setup ──► PHASE 1: Data & Graph Core ──► PHASE 2: Intelligence API ──► PHASE 3: Bento UI & Canvas
     [Gate 0: Approved]              [TDD Gate: Green]               [FastAPI Gate: Clean]          [Gate 2: Pre-Commit]
```

---

### Phase 0: Monorepo Architecture & Scaffolding
* **Assigned Agent:** `code-architect`
* **Deliverables:**
  * Clean, production-ready workspace structure:
    ```
    ai-career-navigator/
    ├── apps/
    │   ├── api/                   # Python 3.11+ FastAPI Service
    │   │   ├── core/              # Config, security, logging
    │   │   ├── graph/             # NetworkX / CT-A* algorithm engine
    │   │   ├── routers/           # REST endpoints (intake, roadmap, mentor)
    │   │   └── tests/             # Pytest test suite (100% coverage)
    │   └── web/                   # Next.js 15 (React 19, TypeScript)
    │       ├── app/               # App Router pages (Dashboard, Canvas, Mentor)
    │       ├── components/        # Bento cards, React Flow nodes, Drawers
    │       └── styles/            # Tailwind CSS tokens
    └── packages/
        └── shared-types/          # Shared TypeScript / JSON schema interfaces
    ```

---

### Phase 1: Data Layer & Graph Seed (TDD First)
* **Assigned Agents:** `database-reviewer` + `tdd-guide`
* **Deliverables:**
  1. **PostgreSQL Migration:** Apply full schema (`tenants_schools`, `student_profiles`, `oer_resources` with vector support).
  2. **Knowledge Graph Seeding:** 
     * Ingest 40+ high-impact modern career roles (Full-stack, Robotics, AI, Biotech).
     * Map CBSE/ICSE Grade 10/11 subjects and prerequisite dependency chains.
     * Index 200+ verified free course units (Khan Academy, NPTEL, MIT OCW) with 384-dimensional embeddings.
  3. **TDD Unit Tests:** 
     * Write tests asserting graph has **zero circular dependencies** (`nx.is_directed_acyclic_graph == True`).
     * Verify all target careers have at least one viable high school prerequisite path.

---

### Phase 2: Algorithm & FastAPI Intelligence Layer
* **Assigned Agents:** `python-reviewer` + `fastapi-reviewer` + `tdd-guide`
* **Deliverables:**
  1. **CT-A\* Pathfinder Implementation:**
     * Topological sort execution.
     * Critical path identification with edge cost weighting.
     * "Next Best Skill" calculation heuristic.
  2. **FastAPI Endpoints:**
     * `POST /api/v1/roadmap/generate`: Generates student DAG in $<50\text{ms}$.
     * `POST /api/v1/roadmap/what-if`: Real-time subject toggle simulation.
     * `GET /api/v1/skills/{id}/resources`: Instant vector query for Khan/NPTEL links.
     * `POST /api/v1/mentor/chat`: Context-aware AI responses grounded in the active graph.
  3. **Test Suite:**
     * `test_dag_generation.py`: Verifies reverse pathfinding and topological sorting.
     * `test_what_if_switchboard.py`: Asserts correct locking/unlocking of branches.

---

### Phase 3: Frontend Craft — Bento Dashboard & Dual Canvas
* **Assigned Agents:** `react-reviewer` + `emil-design-eng` + `a11y-architect`
* **Deliverables:**
  1. **App Shell (Extej & Modular Style):**
     * Sidebar navigation with active indicator pill.
     * Top bar with global search, notification center, and Dark/Light mode toggle.
     * Top stat cards: Active Goal, Readiness Percentage, AI Automation Resilience.
     * Circular progress gauges and numbered milestone task checklist (`01`, `02`, `03`).
  2. **Dual-View Canvas Integration:**
     * **View A: 5-Entity Constellation Map:**
       * Dark cosmic canvas (`#0B0F17`) using React Flow.
       * 🟡 Person, 🔵 Skill (`Proven` vs `Missing`), 🟢 Project, 🟣 Resource, 🔷 Goal.
       * Smooth physics and hover cards.
     * **View B: Roadmap.sh Hierarchical Flowchart:**
       * Clean, structured step-by-step tree with grouped category cards.
     * **Slide-Out Resource Drawer:** Smooth spring animation opening on node click with direct Khan Academy/NPTEL deep links.
  3. **Bottom Bar Actions:**
     * Sticky `Next Best Skill` button.
     * Floating `Mentor Persona` conversation sheet.

---

### Phase 4: Review, Performance & Verification Gates
* **Assigned Agents:** `security-reviewer` + `performance-optimizer` + `verification-loop`
* **Deliverables:**
  * **Gate 1 (Security Review):** Zero leak of student PII, input sanitization, FERPA/COPPA audit.
  * **Gate 2 (Performance Audit):** 
    * Graph traversal $<25\text{ms}$.
    * React Flow canvas rendering $<16.6\text{ms}$ per frame (60fps lock).
    * Lighthouse score: 95+ Accessibility, Performance, and Best Practices.
  * **Gate 3 (Verification & Commit):** Full end-to-end user journey test from student curiosity input to roadmap export.

---

## 3. Work Unit Execution Order (Sequential Steps)

```
[ Step 1: Scaffold Monorepo ]
             │
             ▼
[ Step 2: Seed Graph & Run TDD Tests ]
             │
             ▼
[ Step 3: Implement CT-A* Pathfinder & FastAPI Endpoints ]
             │
             ▼
[ Step 4: Build Next.js Bento Dashboard & App Shell ]
             │
             ▼
[ Step 5: Implement Dual Canvas (Constellation + Roadmap.sh) ]
             │
             ▼
[ Step 6: Integrate What-If Switchboard & Mentor Persona ]
             │
             ▼
[ Step 7: Run ECC Security & Performance Verification Gate ]
```
