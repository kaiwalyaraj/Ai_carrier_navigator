from fastapi import APIRouter, HTTPException
from typing import List, Optional
from apps.api.core.models import CareerRoleDTO, PivotOptionDTO
from apps.api.graph.engine import graph_engine
from apps.api.data.seed_data import CAREER_ROLES

router = APIRouter(prefix="/careers", tags=["Career Roles & Labor Market"])

@router.get("", response_model=List[CareerRoleDTO])
def list_careers(domain: Optional[str] = None):
    roles = [graph_engine.get_career_dto(c["id"]) for c in CAREER_ROLES]
    if domain:
        roles = [r for r in roles if domain.lower() in r.domain_category.lower()]
    return roles

@router.get("/{career_id}/dossier", response_model=CareerRoleDTO)
def get_career_dossier(career_id: str):
    if career_id not in graph_engine.careers_by_id and career_id not in graph_engine.careers_by_slug:
        raise HTTPException(status_code=404, detail="Career role not found")
    c_id = career_id if career_id in graph_engine.careers_by_id else graph_engine.careers_by_slug[career_id]["id"]
    return graph_engine.get_career_dto(c_id)

@router.get("/{career_id}/pivots", response_model=List[PivotOptionDTO])
def get_career_pivots(career_id: str):
    c_dto = graph_engine.get_career_dto(career_id)
    return c_dto.pivot_options
