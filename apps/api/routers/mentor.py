from fastapi import APIRouter
from apps.api.core.models import MentorChatRequest, MentorChatResponse
from apps.api.graph.engine import graph_engine

router = APIRouter(prefix="/mentor", tags=["Contextual AI Mentor Persona"])

@router.post("/chat", response_model=MentorChatResponse)
def chat_with_mentor(payload: MentorChatRequest):
    res = graph_engine.generate_grounded_mentor_response(
        goal_id=payload.goal_id,
        message=payload.message,
        active_skill_id=payload.active_skill_id
    )
    return MentorChatResponse(**res)
