# Technical Requirements Document (TRD)
## AI Career Navigator — Trajectory & Skill-Gap Mapping Platform

**Document Version:** 1.0.0  
**Status:** Approved Technical Architecture  
**Engineering Stack:** Next.js 15 (React 19) • FastAPI (Python 3.11+) • PostgreSQL 16 + pgvector • NetworkX / Neo4j • Sentence-Transformers  

---

## 1. System Architecture & Topology

The platform follows a decoupled, high-performance micro-service architecture designed for sub-100ms graph queries and explainable, deterministic roadmaps.

```
┌────────────────────────────────────────────────────────────────────────┐
│                      CLIENT TIER (Next.js 15 SSR/CSR)                  │
│  • React 19 + TypeScript + Tailwind CSS                                │
│  • Visual Graph: @xyflow/react (React Flow) with custom SVG bezier edge│
│  • State Management: Zustand + TanStack Query (React Query)            │
│  • Animation Physics: Framer Motion (spring-based drawers & zooms)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS / REST / WSS (Keep-Alive)
┌───────────────────────────────────▼────────────────────────────────────┐
│                    API GATEWAY & SERVICE LAYER (FastAPI)               │
│  • Framework: Python 3.11+ ASGI (Uvicorn / Gunicorn)                   │
│  • Auth: JWT (RS256) + RBAC (Student, Counselor, Parent, Admin)        │
│  • Validation: Pydantic V2 schemas                                     │
│  • Async Task Worker: Celery / Redis (for asynchronous OER scrapers)   │
└─────────────┬────────────────────────────────────────────┬─────────────┘
              │                                            │
┌─────────────▼──────────────┐             ┌───────────────▼─────────────┐
│    GRAPH ENGINE (In-Memory)│             │      DATA PERSISTENCE       │
│  • NetworkX / RustworkX    │             │  • PostgreSQL 16 (Relational│
│  • In-memory DAG cache     │             │  • pgvector (Course Embeds) │
│  • Sub-10ms Topological    │             │  • Redis 7 (Session & Cache)│
│    Sort & A* Pathfinding   │             │  • Neo4j Aura (Optional Sync│
└────────────────────────────┘             └─────────────────────────────┘
```

---

## 2. Core Algorithmic Specifications

### 2.1 Constrained Topological A* (CT-A*) Pathfinder
The learning path generator cannot use unconstrained shortest-path algorithms because:
1. Academic dependencies have strict **AND/OR prerequisite rules** (e.g. *Precalculus AND Physics* required before *Robotics*).
2. The generated subgraph must be **strictly acyclic (DAG)**.
3. Node order must be solvable via **Topological Sorting**.

#### Mathematical Formulation:
Let $G = (V, E)$ be the Directed Knowledge Graph where $V$ represents competencies, subjects, and milestones, and $E$ represents directed prerequisite edges $(u, v)$ where $u$ must precede $v$.

For an edge $(u, v)$, the **Edge Weight** is computed as:
$$W(u, v) = \alpha \cdot \text{Gap}(u) + \beta \cdot \text{EffortHours}(u) + \gamma \cdot \text{CognitiveLoad}(u) - \delta \cdot \text{StudentAffinity}(u)$$

Where:
* $\text{Gap}(u) \in [0, 1]$: $0$ if already `Proven` in student profile, $1$ if `Missing`.
* $\text{EffortHours}(u)$: Estimated self-study hours based on the mapped OER resource.
* $\text{CognitiveLoad}(u) \in [1, 5]$: Difficulty tier (Bloom's Taxonomy Level).
* $\text{StudentAffinity}(u) \in [0, 1]$: Cosine similarity between student's curiosity vector and topic embedding.
* Hyperparameters: $\alpha = 0.40, \beta = 0.30, \gamma = 0.20, \delta = 0.10$.

#### Algorithm Flow:
```python
def generate_personalized_dag(graph, student_profile, target_career_node):
    # Step 1: Backward traversal to extract all ancestor dependencies
    ancestor_subgraph = nx.ancestors(graph, target_career_node)
    subgraph = graph.subgraph(ancestor_subgraph | {target_career_node}).copy()
    
    # Step 2: Annotate nodes with student status
    for node in subgraph.nodes:
        if node in student_profile.proven_skills:
            subgraph.nodes[node]['status'] = 'PROVEN'
            subgraph.nodes[node]['weight'] = 0.0
        else:
            subgraph.nodes[node]['status'] = 'MISSING'
            subgraph.nodes[node]['weight'] = calculate_node_weight(node, student_profile)
            
    # Step 3: Prune satisfied branches that have no uncompleted dependencies
    # Step 4: Validate Acyclic Property
    assert nx.is_directed_acyclic_graph(subgraph), "Circular prerequisite detected!"
    
    # Step 5: Compute Topological Sort & Critical Path
    topological_order = list(nx.topological_sort(subgraph))
    critical_path = nx.dag_longest_path(subgraph, weight='weight')
    
    return {
        "dag_nodes": list(subgraph.nodes(data=True)),
        "dag_edges": list(subgraph.edges(data=True)),
        "topological_sequence": topological_order,
        "critical_path": critical_path,
        "next_best_skill": critical_path[0] if critical_path else None
    }
```

---

## 3. API Specifications & Endpoints (RESTful)

### 3.1 Student & Discovery Endpoints
| Method | Endpoint | Description | Request / Response Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/intake/curiosity` | Parses natural language hobbies & marks | `Body: { text: str, grades: dict }` $\to$ `Returns: { extracted_competencies: list, recommended_streams: list, top_careers: list }` |
| `GET` | `/api/v1/careers/{career_id}/dossier` | Fetches role intelligence & 10-year stats | `Returns: { role_title, salary_bands, growth_rate, ai_resilience_score, pivot_radius_options }` |
| `POST` | `/api/v1/roadmap/generate` | Generates personalized DAG & flowchart | `Body: { student_id, target_goal_id, current_stream }` $\to$ `Returns: { nodes, edges, critical_path, next_best_skill }` |
| `POST` | `/api/v1/roadmap/what-if` | Real-time stream/subject toggle | `Body: { student_id, target_goal_id, active_subjects: list }` $\to$ `Returns: { unlocked_roles: list, locked_roles: list, delta_cost: float }` |

### 3.2 Skill & Resource Endpoints
| Method | Endpoint | Description | Request / Response Payload |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/skills/{skill_id}/resources` | Returns curated free courses (Khan/NPTEL) | `Returns: { resources: [ { title, provider, url, duration_hrs, format, is_free: true } ] }` |
| `PATCH`| `/api/v1/students/{id}/skills/{skill_id}`| Updates skill state (`PROVEN` / `IN_PROGRESS`) | `Body: { state: "PROVEN", evidence_project_id?: str }` $\to$ Triggers DAG recalculation. |
| `POST` | `/api/v1/mentor/chat` | Contextual Mentor Persona Q&A | `Body: { student_id, goal_id, message: str }` $\to$ `Returns: { reply: str, referenced_nodes: list }` |

---

## 4. Semantic Matching & Vector Search Pipeline

```
1. Resource Syllabi Ingestion (Khan Academy / NPTEL / MIT OCW)
   ├── Extracted Text: Topic summary, prerequisites, learning outcomes
   └── Embeddings: Generated via `all-MiniLM-L6-v2` (384 dimensions)
       │
       ▼
2. Storage in pgvector
   CREATE TABLE oer_resources (
       id UUID PRIMARY KEY,
       title VARCHAR(255),
       provider VARCHAR(50),
       embedding vector(384)
   );
       │
       ▼
3. Skill Gap Query
   Vector Cosine Distance (<=>):
   SELECT id, title, provider, 1 - (embedding <=> :skill_vector) AS similarity
   FROM oer_resources
   WHERE 1 - (embedding <=> :skill_vector) > 0.78
   ORDER BY similarity DESC LIMIT 3;
```

---

## 5. Non-Functional Requirements (NFRs) & Performance Budgets

| Metric | Target SLA | Mitigation Strategy |
| :--- | :--- | :--- |
| **Graph Traversal Latency** | $< 25\text{ ms}$ (P95) | In-memory graph representation using NetworkX/RustworkX cached in Redis. |
| **Full Roadmap Generation** | $< 120\text{ ms}$ (P95) | Pre-computed static career base-graphs; dynamic delta calculation only for student profile overlay. |
| **What-If Toggle Latency** | $< 15\text{ ms}$ | Client-side optimistic edge opacity fading with lightweight async server validation. |
| **Availability** | $99.9\%$ Uptime | Stateless FastAPI containers scaled horizontally on Kubernetes / Docker Compose. |
| **Data Privacy (Minors)** | Strict Compliance | FERPA & COPPA compliant; anonymized student tracking; zero PII sent to third-party LLMs. |
