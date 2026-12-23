from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List
from apps.api.core.models import (
    LearningDAGResponseDTO,
    WhatIfRequest,
    WhatIfResponse
)
from apps.api.graph.engine import graph_engine
from apps.api.data.db import db

router = APIRouter(prefix="/roadmap", tags=["DAG Learning Roadmaps"])

class GenerateRoadmapRequest(BaseModel):
    student_id: str = "demo-learner-01"
    career_id: Optional[str] = None
    target_career_id: Optional[str] = None
    proven_skill_ids: Optional[List[str]] = None
    in_progress_skill_ids: Optional[List[str]] = None
    active_subjects: Optional[List[str]] = None

@router.post("/generate", response_model=LearningDAGResponseDTO)
def generate_roadmap(payload: GenerateRoadmapRequest):
    c_id = payload.career_id or payload.target_career_id or "role-fullstack-dev"
    student_id = payload.student_id or "demo-learner-01"

    # Load persisted profile & skills if not explicitly provided in request
    proven = payload.proven_skill_ids
    in_prog = payload.in_progress_skill_ids
    subjects = payload.active_subjects

    if proven is None or in_prog is None or subjects is None:
        persisted_skills = db.get_student_skills(student_id)
        persisted_profile = db.get_student_profile(student_id)

        if proven is None:
            proven = persisted_skills["proven"]
        if in_prog is None:
            in_prog = persisted_skills["in_progress"]
        if subjects is None and persisted_profile:
            subjects = persisted_profile.get("active_subjects", [])

    dag_result = graph_engine.generate_personalized_dag(
        career_id=c_id,
        student_proven_skills=proven,
        student_in_progress_skills=in_prog,
        student_active_subjects=subjects
    )

    # Persist roadmap completion snapshot
    db.save_roadmap_snapshot(
        student_id=student_id,
        career_id=c_id,
        completion_pct=dag_result.completion_percentage,
        readiness_score=dag_result.readiness_score
    )

    return dag_result

@router.post("/what-if", response_model=WhatIfResponse)
def simulate_what_if_switchboard(payload: WhatIfRequest):
    res = graph_engine.simulate_what_if(
        career_id=payload.career_id,
        active_subjects=payload.active_subjects,
        proven_skill_ids=payload.proven_skill_ids
    )
    return WhatIfResponse(**res)
