from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional, Dict, Any
from pydantic import BaseModel
from apps.api.graph.engine import graph_engine
from apps.api.data.seed_data import CAREER_ROLES, OER_RESOURCES
from apps.api.data.db import db
from datetime import datetime, timezone

router = APIRouter(prefix="/roadmaps", tags=["Canonical Roadmap.sh Engine"])

class CanonicalResourceDTO(BaseModel):
    id: str
    title: str
    url: str
    type: str  # 'article', 'video', 'docs', 'tutorial', 'course'
    provider: str
    duration_hours: Optional[float] = None
    description: Optional[str] = None
    verified_at: Optional[str] = "2026-10-09"

class CanonicalTopicDTO(BaseModel):
    id: str
    slug: str
    title: str
    description: str
    branch: str
    order: int
    level: str = "Beginner"
    status: str = "unvisited"
    prerequisites: List[str] = []
    estimated_duration: Optional[str] = None
    resources: List[CanonicalResourceDTO] = []
    completion_criteria: Optional[str] = None

class CanonicalRoadmapSummaryDTO(BaseModel):
    id: str
    slug: str
    title: str
    description: str
    category: str
    difficulty: str
    estimated_duration: str
    version: str = "1.0.0"
    status: str = "published"
    total_topics: int = 18

class CanonicalRoadmapDetailDTO(BaseModel):
    id: str
    slug: str
    title: str
    description: str
    category: str
    difficulty: str
    estimated_duration: str
    version: str = "1.0.0"
    status: str = "published"
    total_topics: int
    completed_topics: int = 0
    completion_percentage: float = 0.0
    topics: List[CanonicalTopicDTO] = []
    categories: List[Dict[str, Any]] = []

class ProgressToggleRequest(BaseModel):
    user_id: str = "demo-learner-01"
    roadmap_id: str
    topic_id: str
    status: str  # 'PROVEN', 'IN_PROGRESS', 'MISSING'

class UserDashboardSummaryDTO(BaseModel):
    user_id: str
    active_roadmaps_count: int
    total_topics_completed: int
    overall_progress_percentage: float
    active_roadmaps: List[Dict[str, Any]]

@router.get("", response_model=List[CanonicalRoadmapSummaryDTO])
def list_roadmaps(
    category: Optional[str] = Query(None, description="Category/Domain filter"),
    search: Optional[str] = Query(None, description="Search query")
):
    """Public roadmap directory listing all verified curriculum roadmaps."""
    results = []
    for c in CAREER_ROLES:
        # Check category filter
        if category and category.lower() not in c["domain_category"].lower():
            continue
        # Check search query
        if search:
            q = search.lower()
            if q not in c["title"].lower() and q not in c["domain_category"].lower() and q not in c["day_in_the_life_desc"].lower():
                continue

        results.append(CanonicalRoadmapSummaryDTO(
            id=c["id"],
            slug=c["slug"],
            title=c["title"],
            description=c["day_in_the_life_desc"],
            category=c["domain_category"],
            difficulty="Beginner to Advanced",
            estimated_duration="4-6 Months",
            version="1.0.0",
            status="published",
            total_topics=len(c.get("key_competency_ids", [])) + 5
        ))
    return results

@router.get("/{roadmap_id}", response_model=CanonicalRoadmapDetailDTO)
def get_roadmap_detail(roadmap_id: str, user_id: str = "demo-learner-01"):
    """Get full roadmap overview, syllabus, stages and progress."""
    c_id = roadmap_id if roadmap_id in graph_engine.careers_by_id else graph_engine.careers_by_slug.get(roadmap_id, {}).get("id")
    if not c_id or c_id not in graph_engine.careers_by_id:
        raise HTTPException(status_code=404, detail=f"Roadmap '{roadmap_id}' not found")

    career_data = graph_engine.careers_by_id[c_id]

    # Fetch user skills
    persisted_skills = db.get_student_skills(user_id)
    proven = persisted_skills.get("proven", [])
    in_prog = persisted_skills.get("in_progress", [])

    dag = graph_engine.generate_personalized_dag(
        career_id=c_id,
        student_proven_skills=proven,
        student_in_progress_skills=in_prog,
        student_active_subjects=["Mathematics", "Physics", "Computer Science"]
    )

    # Convert nodes to CanonicalTopicDTO
    topics = []
    for idx, node in enumerate(dag.nodes):
        node_status = "unvisited"
        if node.id in proven:
            node_status = "completed"
        elif node.id in in_prog:
            node_status = "in_progress"

        topics.append(CanonicalTopicDTO(
            id=node.id,
            slug=node.id.lower().replace(" ", "-"),
            title=node.label,
            description=node.metadata.get("description", "Core concept milestone in this learning path."),
            branch=node.category or "Foundations",
            order=idx + 1,
            level="Core",
            status=node_status,
            prerequisites=[],
            estimated_duration="2-4 Weeks",
            resources=[]
        ))

    completed_count = len([t for t in topics if t.status == "completed"])
    total_count = len(topics)
    pct = round((completed_count / total_count * 100) if total_count > 0 else 0.0, 1)

    categories_list = []
    for cat in dag.flowchart_categories:
        categories_list.append({
            "category_id": cat.category_id,
            "title": cat.title,
            "color": cat.color,
            "topics_count": len(cat.nodes)
        })

    return CanonicalRoadmapDetailDTO(
        id=career_data["id"],
        slug=career_data["slug"],
        title=career_data["title"],
        description=career_data["day_in_the_life_desc"],
        category=career_data["domain_category"],
        difficulty="Beginner to Advanced",
        estimated_duration="4-6 Months",
        version="1.0.0",
        status="published",
        total_topics=total_count,
        completed_topics=completed_count,
        completion_percentage=pct,
        topics=topics,
        categories=categories_list
    )

@router.get("/{roadmap_id}/topics/{topic_id}", response_model=CanonicalTopicDTO)
def get_roadmap_topic(roadmap_id: str, topic_id: str):
    """Get single topic detail, prerequisites, and learning resources."""
    matching_resources = [r for r in OER_RESOURCES if r.get("skill_id") == topic_id]
    dto_resources = []
    for r in matching_resources:
        dto_resources.append(CanonicalResourceDTO(
            id=r.get("id", ""),
            title=r.get("title", ""),
            url=r.get("deep_link_url", ""),
            type=str(r.get("format_type", "article")).lower(),
            provider=r.get("provider", "Open Education"),
            duration_hours=r.get("duration_hours"),
            description=r.get("description")
        ))

    return CanonicalTopicDTO(
        id=topic_id,
        slug=topic_id,
        title=topic_id.replace("sk-", "").replace("-", " ").title(),
        description="Comprehensive study module with curated documentation, video lectures, and practice sandboxes.",
        branch="Curriculum Branch",
        order=1,
        level="Intermediate",
        status="unvisited",
        prerequisites=[],
        estimated_duration="10-15 Hours",
        resources=dto_resources
    )

@router.post("/progress/toggle")
def toggle_progress(payload: ProgressToggleRequest):
    """Toggle status for a topic in a roadmap (PROVEN, IN_PROGRESS, MISSING)."""
    db.save_skill_state(
        student_id=payload.user_id,
        skill_id=payload.topic_id,
        status=payload.status
    )
    return {
        "status": "success",
        "user_id": payload.user_id,
        "topic_id": payload.topic_id,
        "new_status": payload.status,
        "updated_at": datetime.now(timezone.utc).isoformat()
    }

@router.get("/dashboard/{user_id}", response_model=UserDashboardSummaryDTO)
def get_dashboard_progress(user_id: str = "demo-learner-01"):
    """Get learner dashboard summary of active roadmaps and completion percentages."""
    skills_state = db.get_student_skills(user_id)
    proven_count = len(skills_state.get("proven", []))

    # Seed 3 representative active roadmaps
    active = []
    sample_roles = CAREER_ROLES[:3]
    for role in sample_roles:
        active.append({
            "id": role["id"],
            "title": role["title"],
            "category": role["domain_category"],
            "description": role["day_in_the_life_desc"],
            "completion_percentage": 25.0 if role["id"] != "role-fullstack-dev" else min(100.0, proven_count * 12.5),
            "completed_topics": 3 if role["id"] != "role-fullstack-dev" else proven_count,
            "total_topics": 18,
            "last_active": "Today"
        })

    return UserDashboardSummaryDTO(
        user_id=user_id,
        active_roadmaps_count=len(active),
        total_topics_completed=proven_count,
        overall_progress_percentage=round(min(100.0, proven_count * 10.0), 1),
        active_roadmaps=active
    )
