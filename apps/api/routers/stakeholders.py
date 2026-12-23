from fastapi import APIRouter
from typing import List
from apps.api.core.models import (
    CounselorCohortStudentDTO,
    ParentDeriskingDossierDTO
)
from apps.api.graph.engine import graph_engine

router = APIRouter(prefix="", tags=["Triad Stakeholder Portals"])

COHORT_MOCK_DATA = [
    CounselorCohortStudentDTO(
        id="std-01",
        name="Aarav Sharma",
        grade=10,
        stream="Science-PCM",
        target_goal="Full-stack Software Engineer",
        readiness_pct=68.5,
        at_risk=False,
        risk_reason=None,
        last_active="Today at 10:30 AM"
    ),
    CounselorCohortStudentDTO(
        id="std-02",
        name="Rhea Patel",
        grade=12,
        stream="Commerce-with-Math",
        target_goal="Quantitative Finance & Algorithmic Strategist",
        readiness_pct=54.0,
        at_risk=False,
        risk_reason=None,
        last_active="Yesterday"
    ),
    CounselorCohortStudentDTO(
        id="std-03",
        name="Kavya Iyer",
        grade=11,
        stream="Science-PCB",
        target_goal="Computational Biologist & Genomics Scientist",
        readiness_pct=72.0,
        at_risk=False,
        risk_reason=None,
        last_active="2 hours ago"
    ),
    CounselorCohortStudentDTO(
        id="std-04",
        name="Kabir Mehta",
        grade=10,
        stream="Humanities",
        target_goal="Autonomous Robotics Systems Architect",
        readiness_pct=28.0,
        at_risk=True,
        risk_reason="Missing prerequisite: Grade 11 Physics & Higher Math requirement for Engineering",
        last_active="3 days ago"
    ),
    CounselorCohortStudentDTO(
        id="std-05",
        name="Ananya Verma",
        grade=11,
        stream="Science-PCM",
        target_goal="Design Engineer & Creative Technologist",
        readiness_pct=81.0,
        at_risk=False,
        risk_reason=None,
        last_active="Today at 2:15 PM"
    )
]

@router.get("/counselor/cohort", response_model=List[CounselorCohortStudentDTO])
def get_counselor_cohort():
    return COHORT_MOCK_DATA

@router.get("/parent/derisking/{career_id}", response_model=ParentDeriskingDossierDTO)
def get_parent_derisking_dossier(career_id: str):
    res = graph_engine.get_parent_derisking_dossier(career_id)
    return ParentDeriskingDossierDTO(**res)
