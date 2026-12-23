from fastapi import APIRouter
from typing import List, Dict, Any
from apps.api.core.models import CuriosityIntakeRequest, CuriosityIntakeResponse
from apps.api.graph.engine import graph_engine
from apps.api.data.seed_data import HIGH_SCHOOL_SUBJECTS

router = APIRouter(prefix="/intake", tags=["Discovery & Intake"])

@router.post("/curiosity", response_model=CuriosityIntakeResponse)
def handle_curiosity_intake(payload: CuriosityIntakeRequest):
    result = graph_engine.match_curiosity_intake(
        interests_text=payload.interests_text,
        favorite_subjects=payload.favorite_subjects,
        disliked_subjects=payload.disliked_subjects
    )
    return CuriosityIntakeResponse(**result)

@router.get("/subjects", response_model=List[Dict[str, Any]])
def get_high_school_subjects():
    return HIGH_SCHOOL_SUBJECTS
