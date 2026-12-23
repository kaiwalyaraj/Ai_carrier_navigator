import pytest
from fastapi.testclient import TestClient
from apps.api.main import app

client = TestClient(app)

def test_canonical_roadmaps_directory():
    response = client.get("/api/v1/roadmaps")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 40

    first = data[0]
    assert "id" in first
    assert "title" in first
    assert "category" in first
    assert "difficulty" in first
    assert "estimated_duration" in first
    assert "total_topics" in first

def test_canonical_roadmaps_category_filter():
    response = client.get("/api/v1/roadmaps?category=Artificial+Intelligence")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    for r in data:
        assert "Artificial Intelligence" in r["category"]

def test_canonical_roadmap_detail():
    response = client.get("/api/v1/roadmaps/role-fullstack-dev")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == "role-fullstack-dev"
    assert "topics" in data
    assert "categories" in data
    assert len(data["topics"]) > 0
    assert len(data["categories"]) > 0
    assert "completion_percentage" in data

def test_canonical_roadmap_not_found():
    response = client.get("/api/v1/roadmaps/non-existent-roadmap-999")
    assert response.status_code == 404

def test_canonical_topic_detail():
    response = client.get("/api/v1/roadmaps/role-fullstack-dev/topics/sk-html-css")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == "sk-html-css"
    assert "resources" in data
    assert isinstance(data["resources"], list)

def test_canonical_dashboard_progress():
    response = client.get("/api/v1/roadmaps/dashboard/demo-learner-01")
    assert response.status_code == 200
    data = response.json()
    assert data["user_id"] == "demo-learner-01"
    assert "active_roadmaps" in data
    assert len(data["active_roadmaps"]) > 0
    assert "overall_progress_percentage" in data

def test_canonical_progress_toggle():
    payload = {
        "user_id": "demo-learner-01",
        "roadmap_id": "role-fullstack-dev",
        "topic_id": "sk-html-css",
        "status": "PROVEN"
    }
    response = client.post("/api/v1/roadmaps/progress/toggle", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert data["new_status"] == "PROVEN"
