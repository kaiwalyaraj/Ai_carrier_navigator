import pytest
from fastapi.testclient import TestClient
from apps.api.main import app

client = TestClient(app)

def test_career_pivots_endpoint():
    response = client.get("/api/v1/careers/role-fullstack-dev/pivots")
    assert response.status_code == 200
    pivots = response.json()
    assert len(pivots) > 0
    assert "overlap_pct" in pivots[0]
    assert pivots[0]["overlap_pct"] >= 70

def test_career_not_found_404():
    response = client.get("/api/v1/careers/non-existent-career-xyz/dossier")
    assert response.status_code == 404

def test_intake_subjects_endpoint():
    response = client.get("/api/v1/intake/subjects")
    assert response.status_code == 200
    subjects = response.json()
    assert len(subjects) >= 10
    assert any("Mathematics" in s["name"] for s in subjects)

def test_intake_curiosity_full():
    payload = {
        "interests_text": "I want to explore astrophysics, space propulsion, and orbital mechanics",
        "favorite_subjects": ["Physics", "Mathematics"],
        "disliked_subjects": ["Biology"],
        "current_grade": 10
    }
    response = client.post("/api/v1/intake/curiosity", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert len(data["top_careers"]) >= 2
    # First career should be related to astrophysics or physics
    top_title = data["top_careers"][0]["title"].lower()
    assert any(term in top_title for term in ["astro", "physic", "space", "systems", "robotics"])
    assert len(data["recommended_streams"]) > 0

def test_update_skill_state_patch():
    response = client.patch(
        "/api/v1/students/demo-learner-01/skills/sk-react-next",
        json={"skill_id": "sk-react-next", "status": "PROVEN"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["updated"] is True
    assert data["status"] == "PROVEN"

def test_parent_derisking_values():
    response = client.get("/api/v1/parent/derisking/role-ai-engineer")
    assert response.status_code == 200
    data = response.json()
    assert data["career"]["title"] == "AI & Deep Learning Engineer"
    assert data["career"]["ai_resilience_score"] >= 8.0
    assert "degree_roi_analysis" in data
    assert "parent_action_items" in data
