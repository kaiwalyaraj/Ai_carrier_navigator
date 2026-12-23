# Product Requirements Document (PRD)
## AI Career Navigator — Trajectory & Skill-Gap Mapping Platform

**Document Version:** 1.0.0  
**Status:** Approved / In Review  
**Last Updated:** October 2026  
**Primary Stakeholders:** High School Students (Grades 9–12), Guidance Counselors, Parents  
**Companion Documents:**
* 🎨 [UI/UX Design System PRD](UI_UX_PRD.md)
* ⚙️ [Technical Requirements Document (TRD)](TECHNICAL_REQUIREMENTS.md)
* 🗄️ [Backend & Database Schema Document](BACKEND_SCHEMA.md)
* 🚀 [ECC Multi-Agent Implementation Plan](ECC_IMPLEMENTATION_PLAN.md)

---

## 1. Executive Summary & Problem Definition

### 1.1 Context
Secondary school students (ages 14–16, Grades 9–10) are pressured to choose academic streams (Science, Commerce, Arts/Humanities) and electives without visibility into evolving industry roles, emerging career paths, or prerequisite skills.

### 1.2 Core Problem Statement
1. **Irreversibility & Misalignment:** Premature stream choices permanently lock students out of emerging degrees before they understand their options.
2. **Static & Unactionable Guidance:** Traditional counseling relies on static 20-page psychometric PDFs that fail to connect school subjects to actionable learning steps.
3. **Opacity of the 2030+ Job Market:** Parents and schools lack reliable data on which careers are resilient against AI automation versus those facing displacement.
4. **Financial Barriers to Up-Skilling:** Guidance often defaults to expensive private tutoring rather than leveraging world-class, free open-source educational resources (Khan Academy, NPTEL).

### 1.3 Solution Vision
**AI Career Navigator** is a real-time, interactive **Career GPS**. It maps a student's self-assessed interests, academic performance, and aspirations to multi-branch career trees and actionable Directed Acyclic Graph (DAG) learning roadmaps powered by 100% free open educational resources (OER).

---

## 2. Target Personas & Use Cases

| Persona | Role | Core Need | Key Feature Used |
| :--- | :--- | :--- | :--- |
| **Aarav (15)** | Grade 10 Student | Doesn't know what stream to take; likes video games and biology; dislikes chemistry. | Curiosity-First Intake, What-If Switchboard, Constellation Canvas. |
| **Rhea (17)** | Grade 12 Student (Commerce) | Locked into Commerce stream; wants to pivot into tech/fintech without doing pure engineering. | Forward Expansion & Bridge Paths, Roadmap.sh Flowchart, Free Course Matcher. |
| **Ms. Sharma** | School Guidance Counselor | Manages 450 students; needs to spot students at risk of missing university requirements. | Counselor Cockpit, Cohort Analytics, School Curriculum Constraint Filter. |
| **Mr. & Mrs. Patel**| Parents | Want financial security and proof that emerging careers are real, accredited, and AI-resilient. | Parent De-risking Dashboard, Career Dossier, Pivot Radius Calculator. |

---

## 3. Comprehensive Feature Specifications (FRD)

```
                       SYSTEM ARCHITECTURE MAP
                       
┌────────────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER (UI)                         │
│  [Dual View: 🌌 Constellation Map  |  🗺️ Roadmap.sh Flowchart View]   │
│  [Interactive Slide-Out Drawer]      [What-If Switchboard]             │
│  [Bottom Bar: ⚡ Next Best Skill     |  🎙️ Mentor Persona]             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                       INTELLIGENCE LAYER (API)                         │
│  • Triple-Entry Intake Engine          • Topological DAG Pathfinder    │
│  • Evidence Skill-State Auditor        • Free OER Resource Matcher     │
│  • 10-Year Labor Predictor             • Automation Resilience Engine  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                         DATA LAYER (STORAGE)                           │
│  • Multi-Tier Knowledge Graph          • Free Course Catalog (OER)     │
│  • Student Profiles & Progress         • Labor Market Benchmarks (WEF) │
└────────────────────────────────────────────────────────────────────────┘
```

---

### FR-1: Triple-Entry Flexible Intake Engine
* **Objective:** Remove the barrier of forcing undecided 15-year-olds to name a career or stream prematurely.
* **Functional Requirements:**
  * **Mode A (Curiosity-First Discovery):** Scenario-based, low-stress interest prompts for Grade 9/10 students. Recommends top 3–4 career fields and ideal Grade 11 streams/electives.
  * **Mode B (Reverse Pathfinding):** Goal-driven entry for students with a dream job (e.g., *"Robotics Engineer"*). Works backward through college degrees, streams, and foundational skills.
  * **Mode C (Forward Expansion & Bridge Paths):** For Grade 11/12 students already enrolled in a stream. Unlocks modern hybrid careers and calculates short bridge pathways.

---

### FR-2: 5-Entity "Constellation" Graph Canvas
* **Objective:** Provide an intuitive, dark-mode visual network mapping all career dimensions.
* **Functional Requirements:**
  * Support 5 color-coded entity types:
    * 🟡 **`Person`**: The student (`Demo Learner`) and guidance counselors/mentors.
    * 🔵 **`Skill`**: Atomic competencies and subject topics.
    * 🟢 **`Project`**: Hands-on evidence artifacts (e.g., *"API-backed Portfolio"*, *"Task Tracker Web App"*).
    * 🟣 **`Resource`**: Specific learning modules (e.g., *"Build a Flask CRUD App tutorial"*, Khan Academy units).
    * 🔷 **`Goal`**: The destination anchor (e.g., *"Full-stack Developer"*).
  * Interactive pan, zoom, force-directed node drag, and hover tooltips showing connection type and metadata.

---

### FR-3: Roadmap.sh-Style Flowchart View & Slide-Out Drawers
* **Objective:** Give students a structured, linear, step-by-step curriculum alongside the cosmic graph.
* **Functional Requirements:**
  * **One-Click View Switcher:** Toggle between Constellation View and Roadmap.sh Hierarchical Flowchart View.
  * **Visual Badging System:**
    * 🟣 **Recommended Path** (Critical path to the goal).
    * 🟡 **Alternative / Elective Branch** (Option branches).
    * 🟢 **Mastered Milestone** (Completed/proven).
    * ⚪ **Locked Prerequisite** (Gated until prerequisites clear).
  * **Interactive Slide-Out Drawer:** Clicking any node reveals:
    * Plain-English concept summary.
    * Real-world connection to target career.
    * Direct links to curated free resources.
    * Action toggles: `[ Mark as Done ]`, `[ In Progress ]`, `[ Skip / Already Know ]`.
  * **Live Progress Meter:** Real-time percentage completion tracker.

---

### FR-4: Role-Specific Dedicated Career Catalog & In-Depth Dossiers
* **Objective:** Deliver deep, tailored roadmaps for specific industry careers (e.g., Full-Stack Dev, AI Engineer, Biomedical Designer).
* **Functional Requirements:**
  * Dedicated catalog of high-demand, modern career roadmaps spanning Tech, Engineering, Design, and Commerce.
  * **5-Stage Blueprint per Role:**
    1. High School Stream & Elective Requirements.
    2. Foundational Academic Competencies.
    3. Undergraduate College Degree Options.
    4. Applied Portfolio Projects.
    5. Curated Free Course Modules.
  * **Role Dossier Snapshot:** "Day in the Life", 10-year growth forecast (+X%), salary ranges (entry/mid/senior), and AI Automation Resilience Score (1–10).

---

### FR-5: Evidence-Based Skill State Engine ("Proven" vs. "Missing")
* **Objective:** Prevent arbitrary self-reporting and visually distinguish real mastery from skill gaps.
* **Functional Requirements:**
  * **`Proven` State (Blue Node):** Backed by verified academic marks, coursework, or completed portfolio project code.
  * **`Missing` State (Glowing Cyan/White Node):** Clearly flags active skill gaps.
  * Direct dependency lines connecting missing skills to specific 🟣 Resource nodes.

---

### FR-6: "Next Best Skill" Critical Path Engine (Bottom Bar)
* **Objective:** Eliminate choice paralysis by giving the student their single highest-leverage next step.
* **Functional Requirements:**
  * Evaluates current unmastered nodes along the critical path of the DAG.
  * Ranks by: Downstream unlock potential, prerequisite satisfaction, and time-to-mastery.
  * Renders a sticky bottom-bar button: *"Next Best Skill: [Skill Name] — Unlocks 2 Projects"*.

---

### FR-7: Dynamic Free Course & Open Educational Resource (OER) Matcher
* **Objective:** Guarantee 100% zero-paywall learning solutions.
* **Functional Requirements:**
  * Curated indexing of tier-1 free learning providers:
    * **Khan Academy:** Secondary school foundational math, physics, computing.
    * **NPTEL / SWAYAM:** College-level engineering, CS, and applied sciences from IITs & IISc.
    * **MIT OpenCourseWare:** MIT syllabi, lecture notes, and exams.
    * **freeCodeCamp & Harvard CS50:** Free practical coding curricula.
    * **OpenStax:** Free peer-reviewed college textbooks.
    * **Verified Visual Creators:** 3Blue1Brown, StatQuest, CrashCourse.
  * Direct deep links directly to modules (no homepage dead-ends).
  * Prerequisite validation: Never recommends advanced material until foundational nodes are checked off.

---

### FR-8: 10-Year Labor Market Predictor & "Pivot Radius"
* **Objective:** Protect students from degrees vulnerable to AI displacement and give parents peace of mind.
* **Functional Requirements:**
  * Focuses on transferable **foundational primitives** (math, logic, systems thinking) rather than fleeting job titles.
  * Ingests macroeconomic projections: WEF Future of Jobs, BLS 10-year employment outlook.
  * **Automation Resilience Score (1–10):** Evaluates human empathy, complex system synthesis, and physical manipulation.
  * **Pivot Radius Calculator:** Shows 3 adjacent career options sharing 70%+ of the same skill base with estimated pivot time (2–3 months).

---

### FR-9: Interactive "What-If" Stream Switchboard
* **Objective:** Enable risk-free experimentation with elective combinations.
* **Functional Requirements:**
  * Real-time subject selector (e.g., *"Toggle: Drop Chemistry, Add Computer Science"*).
  * Immediate recalculation of graph: newly qualified branches light up in green; disqualified paths turn grey with explicit requirement warnings.

---

### FR-10: Context-Aware "Mentor Persona" Conversational Guide (Bottom Bar)
* **Objective:** Provide friendly, on-demand domain expertise docked at the bottom of the canvas.
* **Functional Requirements:**
  * Adapts tone and knowledge based on the target `Goal` (e.g., Senior Systems Architect for Full-Stack, Clinical Researcher for Biotech).
  * Grounded strictly in the student's active graph state to answer queries like: *"Why do I need to learn Deployment before my next project?"*

---

### FR-11: Triad Stakeholder Portals
* **Student View:** Gamified, visual canvas, quest progression, zero anxiety.
* **Counselor Cockpit:** School cohort analytics, curriculum constraint configuration, early-warning alerts for locked-out tracks.
* **Parent De-risking Dashboard:** University entrance requirements, 10-year job outlook, salary ranges, and safety-net pivot paths.

---

## 4. Technical Architecture & Data Model

### 4.1 Knowledge Graph Node Taxonomy
```
(:Subject)           - High school subjects (e.g. CBSE Grade 10 Math)
(:Competency)        - Atomic skill primitives (e.g. Multivariate Calculus)
(:StreamCombination) - Group of electives (e.g. Science + Applied Math)
(:DegreeProgram)     - Undergraduate degrees (e.g. B.Tech Robotics, B.Des)
(:CareerRole)        - Industry target (e.g. Autonomous Drone Engineer)
(:Resource)          - Free courseware (e.g. Khan Academy Unit 4)
(:Project)           - Portfolio evidence artifact (e.g. Flask CRUD App)
```

### 4.2 Algorithm: Constrained Topological A* (CT-A*)
The pathfinder calculates the optimal learning route via edge cost minimization:
$$\text{Cost} = w_1 \cdot \Delta_{\text{Skill}} + w_2 \cdot T_{\text{Effort}} + w_3 \cdot \Phi_{\text{CognitiveFriction}} - w_4 \cdot A_{\text{Affinity}}$$
* Guarantees a Directed Acyclic Graph (DAG) with zero circular loops.
* Identifies the Critical Path (mandatory sequence) vs. Parallelizable Tracks (weekend electives).

### 4.3 Recommended Tech Stack
* **Frontend:** Next.js 15 (React 19, TypeScript), `@xyflow/react` (React Flow), Tailwind CSS, Framer Motion.
* **Backend:** Python FastAPI (async high-speed API), NetworkX / RustworkX (DAG graph algorithms).
* **Databases:** PostgreSQL (Supabase) + `pgvector` for course embeddings; Neo4j or Postgres CTEs for graph relationships.

---

## 5. Phased Implementation Roadmap

```
PHASE 1: Core Foundation & Data Seed (Weeks 1–3)
├── Knowledge Graph schema & seed dataset (40 roles, CBSE/IB subjects)
├── Ingestion pipeline for Khan Academy & NPTEL course catalogs
└── Deterministic DAG pathfinding algorithm with topological sort

PHASE 2: Interactive Visual Canvas (Weeks 4–6)
├── 5-Entity Constellation Canvas (Dark theme, force-directed physics)
├── Roadmap.sh hierarchical flowchart view with toggle switch
└── Slide-out node drawer with status toggles & free learning links

PHASE 3: Intelligence & Recommendations (Weeks 7–8)
├── "Next Best Skill" critical-path ranking engine
├── Evidence-based skill auditor ("Proven" vs "Missing")
├── "What-If" subject switchboard with real-time recalculation
└── "Mentor Persona" grounded chat assistant

PHASE 4: Triad Dashboards & Polish (Weeks 9–10)
├── Counselor Cockpit (cohort trends & curriculum rules)
├── Parent De-risking Dashboard (college admissions & salary ROI)
└── 1-Click Portfolio / Student Resume export
```
