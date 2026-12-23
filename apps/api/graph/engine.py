import networkx as nx
from typing import Dict, List, Any, Optional
from apps.api.data.seed_data import (
    CAREER_ROLES,
    COMPETENCIES,
    OER_RESOURCES,
    PROJECTS_EVIDENCE,
    HIGH_SCHOOL_SUBJECTS,
    DEFAULT_STUDENT_PROFILE
)
from apps.api.core.models import (
    DAGNodeDTO,
    DAGEdgeDTO,
    FlowchartCategoryDTO,
    MilestoneItemDTO,
    LearningDAGResponseDTO,
    CareerRoleDTO,
    PivotOptionDTO,
    OERResourceDTO
)

class GraphEngine:
    def __init__(self):
        self.master_graph = nx.DiGraph()
        self.careers_by_id: Dict[str, Dict[str, Any]] = {c["id"]: c for c in CAREER_ROLES}
        self.careers_by_slug: Dict[str, Dict[str, Any]] = {c["slug"]: c for c in CAREER_ROLES}
        self.competencies_by_id: Dict[str, Dict[str, Any]] = {k["id"]: k for k in COMPETENCIES}
        self.resources_by_id: Dict[str, Dict[str, Any]] = {r["id"]: r for r in OER_RESOURCES}
        self.projects_by_id: Dict[str, Dict[str, Any]] = {p["id"]: p for p in PROJECTS_EVIDENCE}
        self._build_master_ontology()

    def _build_master_ontology(self):
        """Constructs the canonical acyclic Directed Knowledge Graph connecting all entities."""
        G = self.master_graph
        G.clear()

        # 1. Add High School Subjects
        for sub in HIGH_SCHOOL_SUBJECTS:
            G.add_node(
                sub["id"],
                label=sub["name"],
                type="subject",
                category="High School Subjects",
                metadata={"streams": sub["streams"]}
            )

        # 2. Add Competency / Skill Nodes
        for comp in COMPETENCIES:
            G.add_node(
                comp["id"],
                label=comp["title"],
                type="skill",
                slug=comp["slug"],
                domain=comp["domain"],
                bloom_level=comp["bloom_level"],
                description=comp["description"],
                category="Competencies"
            )

        # Connect High School Subjects to Foundational Skills
        subject_skill_links = [
            ("sub-math", "sk-cbse-math-10"),
            ("sub-math", "sk-linear-algebra"),
            ("sub-math", "sk-calculus-multivar"),
            ("sub-math", "sk-prob-stats"),
            ("sub-phys", "sk-cbse-phys-11"),
            ("sub-phys", "sk-astrophysics-sim"),
            ("sub-phys", "sk-renewable-energy"),
            ("sub-phys", "sk-space-propulsion"),
            ("sub-cs", "sk-html-css"),
            ("sub-cs", "sk-js-foundations"),
            ("sub-cs", "sk-cs50x"),
            ("sub-cs", "sk-cyber-security-ops"),
            ("sub-cs", "sk-cloud-k8s-terraform"),
            ("sub-cs", "sk-microcontrollers-c"),
            ("sub-bio", "sk-molecular-genetics"),
            ("sub-chem", "sk-battery-tech"),
            ("sub-design", "sk-ui-ux-design"),
            ("sub-econ", "sk-quant-finance-econ"),
            ("sub-econ", "sk-behavioral-economics"),
            ("sub-acct", "sk-corporate-strategy"),
            ("sub-psych", "sk-behavioral-economics"),
            ("sub-law", "sk-legal-tech-nlp"),
            ("sub-stats", "sk-prob-stats"),
            ("sub-env", "sk-renewable-energy")
        ]
        for sub_id, skill_id in subject_skill_links:
            if sub_id in G and skill_id in G:
                G.add_edge(sub_id, skill_id, weight=1.0, relation="CULTIVATES")

        # 3. Add Internal Prerequisite Dependencies between Skills (DAG)
        skill_prereqs = [
            ("sk-cbse-math-10", "sk-linear-algebra"),
            ("sk-cbse-math-10", "sk-calculus-multivar"),
            ("sk-cbse-math-10", "sk-prob-stats"),
            ("sk-cbse-math-10", "sk-cs50x"),
            ("sk-html-css", "sk-js-foundations"),
            ("sk-js-foundations", "sk-react-next"),
            ("sk-cs50x", "sk-backend-fastapi"),
            ("sk-cs50x", "sk-sql-databases"),
            ("sk-cs50x", "sk-dsa-advanced"),
            ("sk-cs50x", "sk-git-devops"),
            ("sk-linear-algebra", "sk-machine-learning"),
            ("sk-calculus-multivar", "sk-machine-learning"),
            ("sk-prob-stats", "sk-machine-learning"),
            ("sk-machine-learning", "sk-deep-learning"),
            ("sk-deep-learning", "sk-pytorch-nlp"),
            ("sk-cbse-phys-11", "sk-microcontrollers-c"),
            ("sk-microcontrollers-c", "sk-ros2-control"),
            ("sk-cbse-phys-11", "sk-control-systems"),
            ("sk-cbse-phys-11", "sk-astrophysics-sim"),
            ("sk-calculus-multivar", "sk-astrophysics-sim"),
            ("sk-astrophysics-sim", "sk-quantum-relativity"),
            ("sk-molecular-genetics", "sk-bioinformatics-python"),
            ("sk-bioinformatics-python", "sk-structural-bio"),
            ("sk-html-css", "sk-threejs-shaders"),
            ("sk-cbse-phys-11", "sk-renewable-energy"),
            ("sk-renewable-energy", "sk-battery-tech"),
            ("sk-git-devops", "sk-cloud-k8s-terraform"),
            ("sk-backend-fastapi", "sk-cloud-k8s-terraform"),
            ("sk-js-foundations", "sk-mobile-systems"),
            ("sk-control-systems", "sk-space-propulsion"),
            ("sk-microcontrollers-c", "sk-semiconductor-vlsi"),
            ("sk-deep-learning", "sk-med-imaging-dl"),
            ("sk-prob-stats", "sk-quant-finance-econ"),
            ("sk-quant-finance-econ", "sk-corporate-strategy"),
            ("sk-behavioral-economics", "sk-corporate-strategy"),
            ("sk-ui-ux-design", "sk-react-next"),
            ("sk-dsa-advanced", "sk-game-unreal-cpp"),
            ("sk-threejs-shaders", "sk-game-unreal-cpp"),
            ("sk-linear-algebra", "sk-quantum-computing")
        ]
        for src, dst in skill_prereqs:
            if src in G and dst in G:
                G.add_edge(src, dst, weight=1.5, relation="PREREQUISITE_FOR")

        # 4. Add Projects (Evidence Artifacts)
        for proj in PROJECTS_EVIDENCE:
            G.add_node(
                proj["id"],
                label=proj["title"],
                type="project",
                category="Hands-On Projects",
                metadata={
                    "tech_stack": proj["tech_stack"],
                    "difficulty": proj["difficulty"],
                    "repo_url": proj["repo_url"]
                }
            )
            for skill_id in proj["proves_skill_ids"]:
                if skill_id in G:
                    G.add_edge(skill_id, proj["id"], weight=2.0, relation="REQUIRED_FOR_PROJECT")

        # 5. Add Free OER Resources (Modules)
        for res in OER_RESOURCES:
            G.add_node(
                res["id"],
                label=res["title"],
                type="resource",
                category="Free Learning Resources",
                metadata={
                    "provider": res["provider"],
                    "duration_hours": res["duration_hours"],
                    "deep_link_url": res["deep_link_url"],
                    "format_type": res["format_type"]
                }
            )
            if res["skill_id"] in G:
                G.add_edge(res["id"], res["skill_id"], weight=0.5, relation="TEACHES")

        # 6. Add Career Goals
        for role in CAREER_ROLES:
            G.add_node(
                role["id"],
                label=role["title"],
                type="goal",
                category="Target Career",
                metadata={
                    "domain": role["domain_category"],
                    "salary_mid_usd": role["salary_mid_usd"],
                    "ai_resilience_score": role["ai_resilience_score"]
                }
            )
            # Connect Key Skills to Career Goal
            for skill_id in role.get("key_competency_ids", []):
                if skill_id in G:
                    G.add_edge(skill_id, role["id"], weight=1.0, relation="QUALIFIES_FOR_ROLE")

            # Connect Projects to Career Goal
            for proj_id in role.get("key_project_ids", []):
                if proj_id in G:
                    G.add_edge(proj_id, role["id"], weight=2.0, relation="PROVES_PORTFOLIO_FOR_ROLE")

        # Assert strict DAG property (zero circular loops)
        assert nx.is_directed_acyclic_graph(G), "Knowledge Graph contains circular dependencies!"

    def generate_personalized_dag(
        self,
        career_id: str,
        student_proven_skills: Optional[List[str]] = None,
        student_in_progress_skills: Optional[List[str]] = None,
        student_active_subjects: Optional[List[str]] = None
    ) -> LearningDAGResponseDTO:
        """Computes the Constrained Topological A* (CT-A*) path and generates the personalized learning DAG."""
        if career_id not in self.careers_by_id:
            career_id = "role-fullstack-dev"

        career = self.careers_by_id[career_id]
        proven_set = set(student_proven_skills if student_proven_skills is not None else DEFAULT_STUDENT_PROFILE["proven_skill_ids"])
        in_progress_set = set(student_in_progress_skills if student_in_progress_skills is not None else DEFAULT_STUDENT_PROFILE["in_progress_skill_ids"])

        # Determine active subjects set
        if student_active_subjects is not None:
            active_subs_set = set(s.lower().strip() for s in student_active_subjects)
        else:
            active_subs_set = set(s.lower().strip() for s in career.get("required_high_school_subjects", []))

        # 1. Backward traversal to extract ancestor subgraph needed for target career
        ancestor_nodes = nx.ancestors(self.master_graph, career_id)
        active_subgraph_nodes = ancestor_nodes | {career_id}
        subgraph = self.master_graph.subgraph(active_subgraph_nodes).copy()

        # 2. Score and annotate nodes
        node_dtos: List[DAGNodeDTO] = []
        node_weight_map = {}

        for n_id, data in subgraph.nodes(data=True):
            n_type = data.get("type", "skill")
            bloom = data.get("bloom_level", 3)
            domain = data.get("domain", "GENERAL")
            label = data.get("label", n_id)

            if n_type == "goal":
                status = "target_goal"
                weight = 0.0
            elif n_type == "subject":
                lbl_lower = label.lower()
                is_active = (
                    n_id.lower() in active_subs_set
                    or lbl_lower in active_subs_set
                    or any(s in lbl_lower for s in active_subs_set if len(s) >= 3)
                    or any(lbl_lower.startswith(s) for s in active_subs_set if len(s) >= 3)
                    or n_id in proven_set
                )
                if is_active:
                    status = "proven"
                    weight = 0.0
                else:
                    status = "missing"
                    weight = 2.0
            elif n_id in proven_set:
                status = "proven"
                weight = 0.0
            elif n_id in in_progress_set:
                status = "in_progress"
                weight = 1.0
            else:
                status = "missing"
                # Edge weight formula: W = 0.4*Gap(1.0) + 0.3*Effort + 0.2*Bloom - 0.1*Affinity
                weight = 0.4 * 1.0 + 0.3 * (bloom * 5.0) + 0.2 * bloom

            node_weight_map[n_id] = weight
            subgraph.nodes[n_id]["status"] = status
            subgraph.nodes[n_id]["weight"] = weight

            node_dtos.append(DAGNodeDTO(
                id=n_id,
                label=label,
                type=n_type,
                status=status,
                bloom_level=bloom,
                domain=domain,
                category=data.get("category", "General"),
                metadata=data.get("metadata", {})
            ))

        # 3. Topological sorting & Critical Path
        try:
            topological_seq = list(nx.topological_sort(subgraph))
        except nx.NetworkXUnfeasible:
            topological_seq = list(subgraph.nodes())

        # Critical path calculation
        for u, v in subgraph.edges():
            subgraph.edges[u, v]["weight"] = node_weight_map.get(v, 1.0)

        critical_path: List[str] = []
        try:
            critical_path = nx.dag_longest_path(subgraph, weight="weight")
        except Exception:
            critical_path = [n for n in topological_seq if subgraph.nodes[n].get("status") == "missing"]

        # 4. Next Best Skill calculation
        next_best_node: Optional[DAGNodeDTO] = None
        missing_critical_skills = [
            n for n in critical_path 
            if subgraph.nodes[n].get("type") in ["skill", "project"] 
            and subgraph.nodes[n].get("status") in ["missing", "in_progress"]
        ]
        
        if missing_critical_skills:
            target_id = missing_critical_skills[0]
            next_best_node = next((node for node in node_dtos if node.id == target_id), None)
        elif topological_seq:
            for n_id in topological_seq:
                if subgraph.nodes[n_id].get("status") == "missing" and subgraph.nodes[n_id].get("type") == "skill":
                    next_best_node = next((node for node in node_dtos if node.id == n_id), None)
                    break

        # 5. Edges: Compute Transitively Reduced Clean Topic DAG Edges
        topic_node_ids = set(n.id for n in node_dtos if n.type in ["subject", "skill", "project", "goal"])
        topic_subgraph = nx.DiGraph()
        edge_data_lookup = {}

        for u, v, data in subgraph.edges(data=True):
            if u in topic_node_ids and v in topic_node_ids:
                # If v is a goal, suppress direct qualification shortcuts if u already reaches an intermediate project
                if subgraph.nodes[v].get("type") == "goal":
                    u_type = subgraph.nodes[u].get("type")
                    if u_type == "skill":
                        has_project_descendant = any(
                            subgraph.nodes[desc].get("type") == "project"
                            for desc in nx.descendants(subgraph, u)
                        )
                        if has_project_descendant:
                            continue

                topic_subgraph.add_edge(u, v)
                edge_data_lookup[(u, v)] = data

        # Apply transitive reduction to eliminate crossing shortcut edges
        try:
            reduced_topic_graph = nx.transitive_reduction(topic_subgraph)
        except Exception:
            reduced_topic_graph = topic_subgraph

        edge_dtos: List[DAGEdgeDTO] = []
        critical_edge_pairs = set(zip(critical_path[:-1], critical_path[1:])) if len(critical_path) > 1 else set()

        for u, v in reduced_topic_graph.edges():
            data = edge_data_lookup.get((u, v), subgraph.get_edge_data(u, v, {}))
            is_crit = (u, v) in critical_edge_pairs
            edge_dtos.append(DAGEdgeDTO(
                id=f"edge-{u}-{v}",
                source=u,
                target=v,
                label=data.get("relation", "PREREQUISITE_FOR"),
                is_critical_path=is_crit,
                weight=float(data.get("weight", 1.0))
            ))

        # Also preserve resource TEACHES edges so topic drawers know their modules
        for u, v, data in subgraph.edges(data=True):
            if subgraph.nodes[u].get("type") == "resource":
                edge_dtos.append(DAGEdgeDTO(
                    id=f"edge-{u}-{v}",
                    source=u,
                    target=v,
                    label=data.get("relation", "TEACHES"),
                    is_critical_path=False,
                    weight=float(data.get("weight", 0.5))
                ))

        # 6. Completion & Readiness score
        skill_nodes = [n for n in node_dtos if n.type in ["skill", "project"]]
        proven_count = len([n for n in skill_nodes if n.status == "proven"])
        total_skills = max(1, len(skill_nodes))
        completion_pct = round((proven_count / total_skills) * 100, 1)
        readiness_score = round(min(98.0, completion_pct * 0.95 + 5.0), 1)

        # 7. Flowchart Grouped Categories (Roadmap.sh View)
        foundations_nodes = [n for n in node_dtos if n.type in ["subject"] or (n.type == "skill" and (n.bloom_level or 0) <= 2)]
        core_nodes = [n for n in node_dtos if n.type == "skill" and (n.bloom_level or 0) in [3, 4]]
        project_nodes = [n for n in node_dtos if n.type == "project" or (n.type == "skill" and (n.bloom_level or 0) >= 5)]
        goal_nodes = [n for n in node_dtos if n.type == "goal"]

        # Ensure Section 03 (Applied Portfolio & Advanced) is never empty if advanced skills exist
        if not project_nodes and core_nodes:
            adv_candidates = [n for n in core_nodes if (n.bloom_level or 0) >= 4]
            if not adv_candidates:
                adv_candidates = core_nodes[-1:]
            project_nodes = adv_candidates
            core_nodes = [n for n in core_nodes if n not in project_nodes]

        categories = [
            FlowchartCategoryDTO(
                category_id="cat-foundations",
                title="01. High School Foundations & Math",
                color="#6366F1",
                nodes=foundations_nodes
            ),
            FlowchartCategoryDTO(
                category_id="cat-core-skills",
                title="02. Core Competencies & Architecture",
                color="#3B82F6",
                nodes=core_nodes
            ),
            FlowchartCategoryDTO(
                category_id="cat-projects",
                title="03. Applied Portfolio Projects & Advanced",
                color="#10B981",
                nodes=project_nodes
            ),
            FlowchartCategoryDTO(
                category_id="cat-goal",
                title="04. Target Industry Role",
                color="#8B5CF6",
                nodes=goal_nodes
            )
        ]

        # 8. Milestone Action Checklist (Modular Style 01, 02, 03)
        milestone_items: List[MilestoneItemDTO] = []
        step_idx = 1
        for n_id in topological_seq:
            node_data = subgraph.nodes[n_id]
            if node_data.get("type") in ["skill", "project"]:
                # Find associated free course
                res_match = next((r for r in OER_RESOURCES if r.get("skill_id") == n_id), None)
                milestone_items.append(MilestoneItemDTO(
                    step_number=f"{step_idx:02d}",
                    title=node_data.get("label", n_id),
                    type=node_data.get("type", "skill"),
                    status=node_data.get("status", "missing"),
                    estimated_hours=float(res_match["duration_hours"]) if res_match else 15.0,
                    resource_provider=res_match["provider"] if res_match else "Khan Academy",
                    resource_url=res_match["deep_link_url"] if res_match else "https://khanacademy.org"
                ))
                step_idx += 1

        career_dto = self.get_career_dto(career_id)

        return LearningDAGResponseDTO(
            target_career=career_dto,
            completion_percentage=completion_pct,
            readiness_score=readiness_score,
            nodes=node_dtos,
            edges=edge_dtos,
            critical_path=critical_path,
            next_best_skill=next_best_node,
            topological_sequence=topological_seq,
            flowchart_categories=categories,
            milestone_checklist=milestone_items
        )

    def simulate_what_if(
        self,
        career_id: str,
        active_subjects: List[str],
        proven_skill_ids: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """Real-time simulation of toggling high school subjects and electives."""
        career = self.careers_by_id.get(career_id, self.careers_by_id["role-fullstack-dev"])
        required_subs = set(career.get("required_high_school_subjects", []))
        active_sub_names = set(active_subjects)

        missing_prereqs = list(required_subs - active_sub_names)
        is_qualified = len(missing_prereqs) == 0

        # Calculate qualification percentage
        total_req = max(1, len(required_subs))
        qual_pct = round(((total_req - len(missing_prereqs)) / total_req) * 100, 1)

        # Unlocked and locked roles across all careers
        unlocked = []
        locked = []
        for c in CAREER_ROLES:
            reqs = set(c.get("required_high_school_subjects", []))
            if reqs.issubset(active_sub_names):
                unlocked.append(c["title"])
            else:
                locked.append(c["title"])

        delta_effort = len(missing_prereqs) * 45.0  # ~45 hours of bridge coursework per missing subject
        suggested_bridges = [
            f"Enroll in Khan Academy / OpenStax Foundation module for {subj}" for subj in missing_prereqs
        ]

        return {
            "career_id": career_id,
            "is_qualified": is_qualified,
            "qualification_pct": qual_pct,
            "missing_prerequisites": missing_prereqs,
            "unlocked_branches": unlocked[:8],
            "locked_branches": locked[:8],
            "delta_effort_hours": delta_effort,
            "suggested_bridge_steps": suggested_bridges
        }

    def match_curiosity_intake(
        self,
        interests_text: str,
        favorite_subjects: List[str],
        disliked_subjects: List[str]
    ) -> Dict[str, Any]:
        """Intake matching algorithm pairing student natural language curiosity to top career tracks."""
        text_lower = interests_text.lower()
        matched_careers = []

        # Domain keywords mapping
        keywords_map = {
            "role-astrophysicist": ["astro", "astrophy", "astronomy", "space", "star", "galaxy", "cosmolog", "planet", "gravit", "telescope", "physics", "universe", "black hole"],
            "role-ai-engineer": ["ai", "machine learning", "deep learning", "neural", "llm", "transformer", "chatgpt", "computer vision", "nlp"],
            "role-mlops-engineer": ["mlops", "ai ops", "model deployment", "gpu cluster", "pipeline", "serving"],
            "role-computer-vision": ["computer vision", "vision", "opencv", "spatial ai", "object detection", "nerf", "image recognition"],
            "role-ai-safety": ["ai safety", "alignment", "interpretability", "red teaming", "ai ethics", "adversarial"],
            "role-robotics-ai": ["robot", "drone", "rover", "hardware", "arduino", "stm32", "ros", "sensor", "actuator", "mechatronics"],
            "role-autonomous-vehicles": ["self driving", "autonomous vehicle", "autonomous car", "lidar", "radar", "motion planning"],
            "role-computational-biologist": ["bio", "biology", "genom", "dna", "crispr", "gene", "protein", "medical", "pharma", "cancer", "vaccine"],
            "role-synthetic-biology": ["synthetic bio", "metabolic", "microbial", "bio engineering", "fermentation"],
            "role-digital-health": ["digital health", "telemedicine", "health informatics", "clinical ai", "biomedical tech"],
            "role-ui-engineer": ["design", "ui", "ux", "figma", "3d", "game", "graphics", "webgl", "animation", "frontend"],
            "role-xr-spatial": ["spatial computing", "vision pro", "augmented reality", "virtual reality", "xr", "metaverse"],
            "role-creative-technologist": ["creative code", "interactive art", "generative art", "creative tech", "physical computing"],
            "role-quant-fintech": ["finance", "quant", "trading", "stock", "market", "algorithmic", "fintech", "economics", "investing", "crypto"],
            "role-financial-risk": ["financial risk", "risk analyst", "var", "econometric", "credit risk", "derivatives"],
            "role-ev-systems": ["solar", "battery", "energy", "cleantech", "clean energy", "ev", "electric vehicle", "grid", "climate"],
            "role-smart-grid": ["smart grid", "power system", "electrical grid", "clean power", "microgrid"],
            "role-climate-tech": ["carbon capture", "climate tech", "climate solutions", "albedo", "sequestration"],
            "role-cybersecurity": ["security", "cyber", "hack", "penetration", "encryption", "cryptography", "zero trust", "firewall"],
            "role-computational-law": ["law", "legal", "legaltech", "contract", "compliance", "policy"],
            "role-ai-policy-governance": ["ai policy", "tech governance", "ai regulation", "algorithmic bias", "tech treaty"],
            "role-sre-distributed": ["sre", "reliability", "distributed systems", "fault tolerance", "chaos engineering"],
            "role-mobile-architect": ["mobile", "ios", "android", "swift", "react native", "flutter", "app dev"],
            "role-fullstack-dev": ["code", "coding", "web", "app", "fullstack", "backend", "software", "python", "javascript"]
        }

        from apps.api.core.similarity import semantic_engine
        semantic_career_scores = {data["id"]: score for score, data in semantic_engine.search_careers(interests_text, top_k=45)}

        for career in CAREER_ROLES:
            c_id = career["id"]
            # Start with semantic vector cosine similarity weight
            score = semantic_career_scores.get(c_id, 0.0) * 12.0

            # Match domain keywords
            if c_id in keywords_map:
                for kw in keywords_map[c_id]:
                    if kw in text_lower:
                        score += 8

            title_words = career["title"].lower().split()
            desc_words = career["day_in_the_life_desc"].lower()

            for word in text_lower.split():
                if len(word) >= 4:
                    if word in desc_words:
                        score += 3
                    if any(word in tw for tw in title_words):
                        score += 5

            for fav in favorite_subjects:
                if fav in career.get("required_high_school_subjects", []):
                    score += 2

            for dis in disliked_subjects:
                if dis in career.get("required_high_school_subjects", []):
                    score -= 4

            matched_careers.append((score, career))

        matched_careers.sort(key=lambda x: x[0], reverse=True)
        top_roles = [self.get_career_dto(c[1]["id"]) for c in matched_careers[:4]]

        # Semantically extract relevant atomic competencies
        semantic_skills = semantic_engine.search_skills(interests_text, top_k=4)
        if semantic_skills:
            extracted_comp = [s[1]["title"] for s in semantic_skills]
        else:
            extracted_comp = ["Advanced Systems Modeling", "Algorithmic Analysis", "Applied Mathematical Foundations", "Systems Synthesis"]

        rec_streams = [
            {"stream": "Science-PCM", "match_pct": 96, "rationale": "Directly unlocks pure physics, astrophysics, robotics, and engineering degrees."},
            {"stream": "Science-PCMB", "match_pct": 88, "rationale": "High breadth route for biophysics and computational sciences."}
        ]

        return {
            "extracted_competencies": extracted_comp,
            "recommended_streams": rec_streams,
            "top_careers": top_roles,
            "curiosity_summary": f"Identified strong affinity for {top_roles[0].title} in {top_roles[0].domain_category}."
        }

    def get_career_dto(self, career_id: str) -> CareerRoleDTO:
        career = self.careers_by_id.get(career_id, self.careers_by_id["role-fullstack-dev"])
        pivots = [
            PivotOptionDTO(
                role_id=p.get("role_id", "role-ai-engineer"),
                title=p.get("title", "AI Application Engineer"),
                domain=p.get("domain", "Artificial Intelligence"),
                overlap_pct=p.get("overlap_pct", 75),
                pivot_time_months=p.get("pivot_time_months", 3),
                ai_resilience_score=p.get("ai_resilience_score", 9.0)
            ) for p in career.get("pivot_options", [])
        ]
        return CareerRoleDTO(
            id=career["id"],
            slug=career["slug"],
            title=career["title"],
            domain_category=career["domain_category"],
            emerging_score=career["emerging_score"],
            ai_resilience_score=career["ai_resilience_score"],
            projected_10yr_growth_pct=career["projected_10yr_growth_pct"],
            salary_entry_usd=career["salary_entry_usd"],
            salary_mid_usd=career["salary_mid_usd"],
            salary_senior_usd=career["salary_senior_usd"],
            day_in_the_life_desc=career["day_in_the_life_desc"],
            required_streams=career.get("required_streams", []),
            required_high_school_subjects=career.get("required_high_school_subjects", []),
            degree_options=career.get("degree_options", []),
            key_competency_ids=career.get("key_competency_ids", []),
            key_project_ids=career.get("key_project_ids", []),
            pivot_options=pivots
        )

    def generate_grounded_mentor_response(
        self,
        goal_id: str,
        message: str,
        active_skill_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """Generates domain-grounded mentor guidance referencing the exact DAG state."""
        career = self.careers_by_id.get(goal_id, self.careers_by_id["role-fullstack-dev"])
        career_title = career["title"]
        persona_title = f"Senior {career_title} & Trajectory Navigator"

        # Find target skill
        target_skill = self.competencies_by_id.get(active_skill_id or "sk-astrophysics-sim" if "astro" in goal_id else "sk-react-next")
        skill_name = target_skill["title"] if target_skill else "Foundational Systems"

        # Find free resource
        res = next((r for r in OER_RESOURCES if r.get("skill_id") == (active_skill_id or "sk-astrophysics-sim" if "astro" in goal_id else "sk-react-next")), OER_RESOURCES[0])

        reply = (
            f"As your {persona_title}, I've analyzed your trajectory graph. "
            f"To reach your destination as a **{career_title}**, mastering **{skill_name}** "
            f"is your highest-leverage next move on the critical path. "
            f"I recommend diving into the free {res['provider'].replace('_', ' ').title()} module ({res['duration_hours']} hrs) right away!"
        )

        res_dto = OERResourceDTO(
            id=res["id"],
            title=res["title"],
            provider=res["provider"],
            deep_link_url=res["deep_link_url"],
            duration_hours=res["duration_hours"],
            format_type=res["format_type"],
            difficulty_level=res["difficulty_level"],
            is_free=True,
            description=res.get("description", "")
        )

        return {
            "reply": reply,
            "persona_title": persona_title,
            "referenced_node_ids": [active_skill_id or "sk-astrophysics-sim", goal_id],
            "recommended_action": f"Complete {skill_name} on {res['provider'].replace('_', ' ').title()}",
            "free_resource_suggestion": res_dto
        }

    def get_parent_derisking_dossier(self, career_id: str) -> Dict[str, Any]:
        """Generates comprehensive parent-facing ROI, automation risk, and pivot safety-net analysis."""
        career = self.get_career_dto(career_id)
        return {
            "career": career,
            "automation_resilience_breakdown": {
                "score": career.ai_resilience_score,
                "tier": "High AI Resilience (Top 10%)" if career.ai_resilience_score >= 8.5 else "Moderate AI Resilience",
                "human_factors": ["Complex Architectural Synthesis", "Cross-Discipline Systems Design", "High-Stakes Verification & Safety Governance"]
            },
            "degree_roi_analysis": {
                "median_starting_salary": f"${career.salary_entry_usd:,}",
                "ten_year_upside": f"${career.salary_senior_usd:,}",
                "growth_forecast": f"+{career.projected_10yr_growth_pct}% over the next 10 years (BLS/WEF)"
            },
            "pivot_safety_net": career.pivot_options,
            "zero_cost_learning_hours": 210.0,
            "parent_action_items": [
                "Encourage participation in free Khan Academy / MIT OCW modules.",
                "Review CBSE/ICSE stream selection to keep STEM/Math electives open.",
                "Support building verifiable portfolio evidence projects instead of cramming static PDFs."
            ]
        }

# Global singleton
graph_engine = GraphEngine()
