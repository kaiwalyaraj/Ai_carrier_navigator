import pytest
from fastapi.testclient import TestClient
from apps.api.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["ontology_status"] == "graph_active_and_acyclic"

def test_careers_list_endpoint():
    response = client.get("/api/v1/careers")
    assert response.status_code == 200
    roles = response.json()
    assert len(roles) >= 40

def test_generate_roadmap_endpoint():
    response = client.post(
        "/api/v1/roadmap/generate",
        json={
            "student_id": "demo-learner-01",
            "career_id": "role-fullstack-dev",
            "proven_skill_ids": ["sk-cbse-math-10", "sk-html-css"],
            "in_progress_skill_ids": ["sk-js-foundations"]
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["target_career"]["id"] == "role-fullstack-dev"
    assert len(data["nodes"]) > 0
    assert len(data["edges"]) > 0
    assert "critical_path" in data
    assert len(data["milestone_checklist"]) > 0

def test_what_if_endpoint():
    response = client.post(
        "/api/v1/roadmap/what-if",
        json={
            "career_id": "role-fullstack-dev",
            "active_subjects": ["Mathematics", "Computer Science", "English"],
            "proven_skill_ids": []
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["is_qualified"] is True
    assert data["qualification_pct"] == 100.0

def test_mentor_chat_endpoint():
    response = client.post(
        "/api/v1/mentor/chat",
        json={
            "student_id": "demo-learner-01",
            "goal_id": "role-fullstack-dev",
            "message": "What should I focus on next?",
            "active_skill_id": "sk-react-next"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "reply" in data
    assert "persona_title" in data
    assert len(data["referenced_node_ids"]) > 0

def test_parent_derisking_endpoint():
    response = client.get("/api/v1/parent/derisking/role-fullstack-dev")
    assert response.status_code == 200
    data = response.json()
    assert "career" in data
    assert "automation_resilience_breakdown" in data
    assert "pivot_safety_net" in data
    assert len(data["pivot_safety_net"]) > 0

def test_counselor_cohort_endpoint():
    response = client.get("/api/v1/counselor/cohort")
    assert response.status_code == 200
    cohort = response.json()
    assert len(cohort) > 0
