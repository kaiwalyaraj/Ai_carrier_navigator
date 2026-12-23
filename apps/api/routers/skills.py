from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any, Optional
from apps.api.core.models import CompetencyDTO, OERResourceDTO, SkillStateUpdateDTO
from apps.api.graph.engine import graph_engine
from apps.api.data.seed_data import COMPETENCIES, OER_RESOURCES
from apps.api.data.db import db

router = APIRouter(prefix="", tags=["Competencies & OER Course Matcher"])

@router.get("/skills", response_model=List[CompetencyDTO])
def list_skills():
    res = []
    for c in COMPETENCIES:
        skill_res = [
            OERResourceDTO(
                id=r["id"],
                title=r["title"],
                provider=r["provider"],
                deep_link_url=r["deep_link_url"],
                duration_hours=r["duration_hours"],
                format_type=r["format_type"],
                difficulty_level=r["difficulty_level"],
                is_free=True,
                description=r.get("description", "")
            )
            for r in OER_RESOURCES if r.get("skill_id") == c["id"]
        ]
        res.append(CompetencyDTO(
            id=c["id"],
            slug=c["slug"],
            title=c["title"],
            domain=c["domain"],
            bloom_level=c["bloom_level"],
            description=c["description"],
            resources=skill_res
        ))
    return res

@router.get("/skills/{skill_id}/resources", response_model=List[OERResourceDTO])
def get_skill_resources(skill_id: str):
    matches = [r for r in OER_RESOURCES if r.get("skill_id") == skill_id]
    if not matches:
        matches = OER_RESOURCES[:2]
    return [
        OERResourceDTO(
            id=r["id"],
            title=r["title"],
            provider=r["provider"],
            deep_link_url=r["deep_link_url"],
            duration_hours=r["duration_hours"],
            format_type=r["format_type"],
            difficulty_level=r["difficulty_level"],
            is_free=True,
            description=r.get("description", "")
        )
        for r in matches
    ]

@router.get("/courses", response_model=List[OERResourceDTO])
def list_courses(provider: Optional[str] = None):
    results = OER_RESOURCES
    if provider:
        results = [r for r in results if provider.lower() in r["provider"].lower()]
    return [
        OERResourceDTO(
            id=r["id"],
            title=r["title"],
            provider=r["provider"],
            deep_link_url=r["deep_link_url"],
            duration_hours=r["duration_hours"],
            format_type=r["format_type"],
            difficulty_level=r["difficulty_level"],
            is_free=True,
            description=r.get("description", "")
        )
        for r in results
    ]

@router.get("/courses/search", response_model=List[OERResourceDTO])
def search_courses(
    query: str,
    provider: Optional[str] = None,
    difficulty: Optional[str] = None
):
    from apps.api.core.similarity import semantic_engine
    scored_courses = semantic_engine.search_courses(query=query, provider=provider, difficulty=difficulty)
    return [
        OERResourceDTO(
            id=r["id"],
            title=r["title"],
            provider=r["provider"],
            deep_link_url=r["deep_link_url"],
            duration_hours=r["duration_hours"],
            format_type=r["format_type"],
            difficulty_level=r["difficulty_level"],
            is_free=True,
            description=r.get("description", "")
        )
        for score, r in scored_courses
    ]

@router.patch("/students/{student_id}/skills/{skill_id}", response_model=Dict[str, Any])
def update_student_skill_state(student_id: str, skill_id: str, payload: SkillStateUpdateDTO):
    saved = db.save_skill_state(
        student_id=student_id,
        skill_id=skill_id,
        status=payload.status,
        evidence_type=payload.evidence_type or "ACADEMIC_RECORD",
        evidence_project_id=payload.evidence_project_id
    )
    return {
        "student_id": student_id,
        "skill_id": skill_id,
        "status": payload.status,
        "evidence_project_id": payload.evidence_project_id,
        "updated": True,
        "verified_at": saved["verified_at"],
        "message": f"Skill {skill_id} successfully marked as {payload.status}."
    }

@router.get("/students/{student_id}/skills", response_model=Dict[str, Any])
def get_student_skills(student_id: str):
    return db.get_student_skills(student_id)

@router.get("/students/{student_id}/profile", response_model=Dict[str, Any])
def get_student_profile(student_id: str):
    profile = db.get_student_profile(student_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Student profile not found")
    return profile

