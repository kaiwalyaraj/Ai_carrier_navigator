import pytest
from apps.api.graph.engine import GraphEngine

def test_what_if_switchboard_qualification():
    engine = GraphEngine()

    # Case 1: Student has Math, Physics, Computer Science -> Qualified for Full-stack
    res_qualified = engine.simulate_what_if(
        career_id="role-fullstack-dev",
        active_subjects=["Mathematics", "Computer Science", "English"]
    )
    assert res_qualified["is_qualified"] is True
    assert len(res_qualified["missing_prerequisites"]) == 0
    assert res_qualified["qualification_pct"] == 100.0

    # Case 2: Student drops Computer Science -> Missing prerequisite
    res_missing = engine.simulate_what_if(
        career_id="role-fullstack-dev",
        active_subjects=["Mathematics"]
    )
    assert res_missing["is_qualified"] is False
    assert "Computer Science" in res_missing["missing_prerequisites"]
    assert res_missing["qualification_pct"] < 100.0
    assert len(res_missing["suggested_bridge_steps"]) > 0

def test_curiosity_intake_matching():
    engine = GraphEngine()
    result = engine.match_curiosity_intake(
        interests_text="I love playing video games, programming in python, and building web apps.",
        favorite_subjects=["Computer Science", "Mathematics"],
        disliked_subjects=["Biology"]
    )
    assert len(result["top_careers"]) > 0
    assert len(result["recommended_streams"]) > 0
    # Top career should be tech-related
    top_role_title = result["top_careers"][0].title
    assert any(w in top_role_title.lower() for w in ["engineer", "developer", "design", "technologist"])
