from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class OERResourceDTO(BaseModel):
    id: str
    title: str
    provider: str
    deep_link_url: str
    duration_hours: float
    format_type: str
    difficulty_level: str
    is_free: bool = True
    description: Optional[str] = None

class CompetencyDTO(BaseModel):
    id: str
    slug: str
    title: str
    domain: str
    bloom_level: int = Field(ge=1, le=6)
    description: str
    resources: List[OERResourceDTO] = []

class ProjectEvidenceDTO(BaseModel):
    id: str
    title: str
    description: str
    difficulty: str
    tech_stack: List[str] = []
    repo_url: Optional[str] = None
    live_demo_url: Optional[str] = None
    is_completed: bool = False
    proves_skill_ids: List[str] = []

class PivotOptionDTO(BaseModel):
    role_id: str
    title: str
    domain: str
    overlap_pct: int
    pivot_time_months: int
    ai_resilience_score: float

class CareerRoleDTO(BaseModel):
    id: str
    slug: str
    title: str
    domain_category: str
    emerging_score: float
    ai_resilience_score: float
    projected_10yr_growth_pct: float
    salary_entry_usd: int
    salary_mid_usd: int
    salary_senior_usd: int
    day_in_the_life_desc: str
    required_streams: List[str] = []
    required_high_school_subjects: List[str] = []
    degree_options: List[str] = []
    key_competency_ids: List[str] = []
    key_project_ids: List[str] = []
    pivot_options: List[PivotOptionDTO] = []

class DAGNodeDTO(BaseModel):
    id: str
    label: str
    type: str  # 'person', 'skill', 'project', 'resource', 'goal', 'subject', 'degree'
    status: str  # 'proven', 'in_progress', 'missing', 'recommended', 'locked'
    bloom_level: Optional[int] = None
    domain: Optional[str] = None
    category: Optional[str] = None
    metadata: Dict[str, Any] = {}

class DAGEdgeDTO(BaseModel):
    id: str
    source: str
    target: str
    label: Optional[str] = None
    is_critical_path: bool = False
    weight: float = 1.0

class MilestoneItemDTO(BaseModel):
    step_number: str
    title: str
    type: str
    status: str
    estimated_hours: float
    resource_provider: Optional[str] = None
    resource_url: Optional[str] = None

class FlowchartCategoryDTO(BaseModel):
    category_id: str
    title: str
    color: str
    nodes: List[DAGNodeDTO]

class LearningDAGResponseDTO(BaseModel):
    target_career: CareerRoleDTO
    completion_percentage: float
    readiness_score: float
    nodes: List[DAGNodeDTO]
    edges: List[DAGEdgeDTO]
    critical_path: List[str]
    next_best_skill: Optional[DAGNodeDTO]
    topological_sequence: List[str]
    flowchart_categories: List[FlowchartCategoryDTO]
    milestone_checklist: List[MilestoneItemDTO]

class CuriosityIntakeRequest(BaseModel):
    interests_text: str
    favorite_subjects: List[str] = []
    disliked_subjects: List[str] = []
    current_grade: int = 10
    current_stream: Optional[str] = None

class CuriosityIntakeResponse(BaseModel):
    extracted_competencies: List[str]
    recommended_streams: List[Dict[str, Any]]
    top_careers: List[CareerRoleDTO]
    curiosity_summary: str

class WhatIfRequest(BaseModel):
    career_id: str
    active_subjects: List[str]
    proven_skill_ids: List[str] = []

class WhatIfResponse(BaseModel):
    career_id: str
    is_qualified: bool
    qualification_pct: float
    missing_prerequisites: List[str]
    unlocked_branches: List[str]
    locked_branches: List[str]
    delta_effort_hours: float
    suggested_bridge_steps: List[str]

class SkillStateUpdateDTO(BaseModel):
    student_id: str = "demo-learner-01"
    skill_id: str
    status: str = Field(pattern="^(PROVEN|IN_PROGRESS|MISSING|SKIPPED)$")
    evidence_type: Optional[str] = "ACADEMIC_RECORD"
    evidence_project_id: Optional[str] = None

class MentorChatRequest(BaseModel):
    student_id: str = "demo-learner-01"
    goal_id: str
    message: str
    active_skill_id: Optional[str] = None
    proven_skill_ids: List[str] = []

class MentorChatResponse(BaseModel):
    reply: str
    persona_title: str
    referenced_node_ids: List[str]
    recommended_action: Optional[str]
    free_resource_suggestion: Optional[OERResourceDTO]

class CounselorCohortStudentDTO(BaseModel):
    id: str
    name: str
    grade: int
    stream: str
    target_goal: str
    readiness_pct: float
    at_risk: bool
    risk_reason: Optional[str]
    last_active: str

class ParentDeriskingDossierDTO(BaseModel):
    career: CareerRoleDTO
    automation_resilience_breakdown: Dict[str, Any]
    degree_roi_analysis: Dict[str, Any]
    pivot_safety_net: List[PivotOptionDTO]
    zero_cost_learning_hours: float
    parent_action_items: List[str]
