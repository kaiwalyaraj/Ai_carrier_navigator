# UI/UX Design System & Experience PRD
## AI Career Navigator — Trajectory & Skill-Gap Mapping Platform

**Document Version:** 1.0.0  
**Status:** Approved / Design System Blueprint  
**Design Influences:** Modern Modular Bento-Grid Dashboard (Extej / Modular SaaS) × Cosmic Graph Canvas × Roadmap.sh Curriculum Architecture  

---

## 1. Design Vision & Aesthetic Direction

### The "Dual-Tone" Hybrid Experience
Career discovery platforms often fail by being either **too dry/academic** (boring government portals) or **too chaotic** (overwhelming graph soup). 

Our UI/UX bridges these worlds:
1. **The Executive Dashboard Shell (Inspired by Extej & Modular):**
   * Crisp, clean, editorial bento-grid layout.
   * Soft slate/zinc surfaces, pill badges, circular progress rings, sleek stat cards, and structured lists.
   * Gives students, counselors, and parents an organized, reassuring command center.
2. **The Immersive Discovery Canvas (The Constellation & Roadmap):**
   * Seamlessly embedded inside the dashboard.
   * Smooth 1-click toggle between the **Cosmic Dark Constellation** (exploratory, connected) and the **Roadmap.sh Structured Flowchart** (linear, actionable).

---

## 2. Layout Architecture & App Shell

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ TOP NAVIGATION BAR                                                                     │
│ [Logo: PathCraft]  [ 🔍 Search careers, skills, or subjects... ]    [🔔] [Mode 🌓] [Avatar]│
├──────────────┬─────────────────────────────────────────────────────────────────────────┤
│ SIDEBAR      │ MAIN CONTENT VIEWPORT (BENTO-GRID)                                      │
│              │                                                                         │
│ 🧭 Discover  │ ┌───────────────────────────┬───────────────────────────┬─────────────┐ │
│ 🌌 Canvas    │ │ STAT CARD 1: ACTIVE GOAL  │ STAT CARD 2: READINESS    │ STAT CARD 3 │ │
│ 🗺️ Roadmap   │ │ Full-stack Developer      │ 68% Prepared              │ 4 Milestones│ │
│ ⚡ Next Skill│ ├───────────────────────────┴───────────────────────────┴─────────────┤ │
│ 📚 Courses   │ │ VIEW SWITCHER: [ 🌌 Constellation Map | 🗺️ Roadmap Flow | 📊 Grid ]  │ │
│ 🎙️ Mentor    │ ├─────────────────────────────────────────────────────────────────────┤ │
│ 👥 Counselor │ │                                                                     │ │
│ ⚙️ Settings  │ │                MAIN INTERACTIVE CANVAS / FLOWCHART                  │ │
│              │ │                                                                     │ │
│ ──────────── │ ├─────────────────────────────────────────┬───────────────────────────┤ │
│ [Profile]    │ │ CIRCULAR PROGRESS GAUGES (MODULAR STYLE)│ MILESTONE ACTION LIST     │ │
│ Grade 10 CBSE│ │ [ 85% Foundation ] [ 40% Specialized ]  │ 01. HTML/CSS (Done) ✅     │ │
│ [Theme: 🌓]  │ │                                         │ 02. Deployment (Missing)⚠️│ │
└──────────────┴─┴─────────────────────────────────────────┴───────────────────────────┴─┘
```

---

## 3. UI Component Blueprint (Blending the References)

### 3.1 Top Metric Stat Cards (Extej Influence)
* **Surface:** Clean white card (`bg-white dark:bg-zinc-900`), subtle border (`border border-slate-100 dark:border-zinc-800`), soft drop shadow (`shadow-sm`).
* **Content:**
  * **Card 1: Active Target Goal:** Displays target role (*"Full-stack Developer"*), category badge (*"Software & Systems"*), and 10-year growth tag (*"+26% High Growth"*).
  * **Card 2: Automation Resilience Score:** Circular gauge or pill badge (*"8.4/10 AI-Resilient"*).
  * **Card 3: Next Immediate Milestone:** Quick-action shortcut to the *Next Best Skill* with estimated effort (*"3 hrs on Khan Academy"*).

### 3.2 Career & Degree Bento Cards (Extej Crypto-Grid Influence)
* Used in **Discovery Mode** to browse emerging careers without cognitive overwhelm.
* **Card Anatomy:**
  * Top-Left: High-contrast domain icon/glyph with vibrant soft background tint (e.g. Neon Emerald for CleanTech, Electric Cyan for AI/Data, Violet for Creative Tech).
  * Top-Right: Arrow link icon ($\nearrow$) for one-click deep dive.
  * Title: Career Name (e.g., *"Autonomous Drone Fleet Architect"*).
  * Subtitle: Required Stream (e.g., *"Math + Physics + CS"*).
  * Bottom Tag: Match percentage badge (e.g., *"94% Affinity with your interests"*).

### 3.3 Skill Progress Rings & Analytics (Modular Influence)
* **Three-Ring Circular Progress Stack:**
  * Ring 1 (80%): **High School Core Primitives** (Math, Logic, Physics).
  * Ring 2 (65%): **Hands-On Evidence Projects** (Completed portfolio items).
  * Ring 3 (42%): **Specialized College Prereqs** (Bridge courses).
* **Color Palette:**
  * Primary Accent: Energetic Indigo / Violet (`#6366F1`)
  * Mastered/Proven: Emerald Green (`#10B981`)
  * Active Skill Gap: Vivid Electric Amber / Coral (`#F59E0B` / `#F43F5E`)
  * Surface Slate: Neutral Porcelain & Deep Carbon (`#F8FAFC` / `#09090B`)

### 3.4 Interactive Action Checklist (Modular List Influence)
* Clean numbered badge list (`01`, `02`, `03`) tracking milestone tasks:
  * `01. HTML & Web Foundations` $\to$ Checked (Green badge `Proven`).
  * `02. Flask CRUD API Project` $\to$ In Progress (Blue badge `Working`).
  * `03. Cloud Deployment Gap` $\to$ Warning (Cyan badge `Next Best Skill`).
* Clicking any item instantly slides out the **Roadmap.sh Resource Drawer**!

---

## 4. The Canvas View Modes: Seamless Integration

The center viewport features an intuitive segmented control:

```
[ 🌌 Constellation Map ]   [ 🗺️ Roadmap.sh Flow ]   [ 📋 Bento Matrix ]
```

1. **Constellation Map View:**
   * Full-screen cosmic dark background (`#0B0F17`).
   * Glowing force-directed nodes: 🟡 Person, 🔵 Skill, 🟢 Project, 🟣 Resource, 🔷 Goal.
   * Tactile physics, zoom controls, and floating hover cards.
2. **Roadmap.sh Flowchart View:**
   * Clean light or dark canvas.
   * Strict top-to-bottom or left-to-right curriculum DAG.
   * Category grouping boxes (Foundations, Advanced, Capstone).
3. **Bento Matrix View (Extej/Modular Style):**
   * Tile-based overview ideal for parents and counselors who prefer clean summary tables over node graphs.

---

## 5. Design Tokens & Typography

### Typography Hierarchy
* **Primary Display & Headings:** `Plus Jakarta Sans` or `Geist Sans`
  * High legibility, modern geometric curves, friendly for high schoolers yet professional for counselors.
* **Body & Data:** `Inter` or `Geist Mono` for timestamps, codes, percentages, and course IDs.
* **Weights:** Medium (500) for UI labels, Semi-Bold (600) for card titles, Bold (700) for key metrics.

### Color Tokens
```css
:root {
  /* Surfaces */
  --bg-app: #F8FAFC;
  --bg-card: #FFFFFF;
  --border-subtle: #E2E8F0;
  
  /* Brand Accents */
  --accent-primary: #4F46E5;       /* Indigo */
  --accent-secondary: #06B6D4;     /* Cyan */
  --accent-highlight: #EC4899;     /* Pink */

  /* Entity Node Colors (From Constellation Legend) */
  --node-person: #FBBF24;          /* Warm Yellow */
  --node-skill: #3B82F6;           /* Electric Blue */
  --node-project: #10B981;         /* Emerald Green */
  --node-resource: #D946EF;        /* Magenta / Fuchsia */
  --node-goal: #6366F1;            /* Glowing Violet */
  --node-gap-missing: #00F0FF;     /* Vivid Light Cyan Alert */
}
```

---

## 6. Micro-Interactions & Tactile Polish (Emil Design Guidelines)

1. **Spring-Based Drawer Slide:** The right-hand learning drawer animates with natural spring physics (`stiffness: 300, damping: 30`), feeling tactile and weightless.
2. **Card Hover Elevation:** Hovering over a career bento card lifts it `translateY(-3px)` with a soft tinted glow matching the category color.
3. **Node Checkmark Celebration:** When a student marks a skill as `Proven`, the node bursts with a subtle micro-confetti particle animation and its connected edges light up green.
4. **Instant Switchboard Feedback:** Toggling a subject in the *What-If Switchboard* smoothly dissolves restricted branches to 30% opacity without jumping or jarring reflows.

---

## 7. Responsive Breakpoints & Device Adaptability
* **Desktop ($>1280\text{px}$):** Full 3-column bento view with persistent sidebar and split canvas.
* **Tablet ($768\text{px} - 1279\text{px}$):** Collapsible icon sidebar, responsive 2-column bento cards, full touch-pan canvas.
* **Mobile ($<768\text{px}$):** Bottom tab navigation, stacked cards, single-column roadmap checklist with tap-to-expand drawers.
