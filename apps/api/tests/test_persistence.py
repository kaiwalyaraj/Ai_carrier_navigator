import pytest
from fastapi.testclient import TestClient
from apps.api.main import app
from apps.api.data.db import db

client = TestClient(app)

def test_student_profile_persistence():
    response = client.get("/api/v1/students/demo-learner-01/profile")
    assert response.status_code == 200
    data = response.json()
    assert data["user_id"] == "demo-learner-01"
    assert data["current_grade"] == 10
    assert len(data["active_subjects"]) > 0

def test_skill_persistence_and_dag_recomputation():
    student_id = "demo-learner-01"
    test_skill = "sk-backend-fastapi"

    # Step 1: Mark sk-backend-fastapi as PROVEN
    patch_res = client.patch(
        f"/api/v1/students/{student_id}/skills/{test_skill}",
        json={"skill_id": test_skill, "status": "PROVEN"}
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "PROVEN"

    # Step 2: Fetch persisted skills list
    skills_res = client.get(f"/api/v1/students/{student_id}/skills")
    assert skills_res.status_code == 200
    skills_data = skills_res.json()
    assert test_skill in skills_data["proven"]

    # Step 3: Generate roadmap DAG without passing explicit proven_skill_ids
    # The endpoint should load the persisted skills from database
    dag_res = client.post(
        "/api/v1/roadmap/generate",
        json={"student_id": student_id, "career_id": "role-fullstack-dev"}
    )
    assert dag_res.status_code == 200
    dag_data = dag_res.json()

    # The node in the returned DAG must have status == 'proven'
    target_node = next((n for n in dag_data["nodes"] if n["id"] == test_skill), None)
    if target_node:
        assert target_node["status"] == "proven"

def test_roadmap_snapshot_saved():
    student_id = "demo-learner-01"
    career_id = "role-fullstack-dev"

    dag_res = client.post(
        "/api/v1/roadmap/generate",
        json={"student_id": student_id, "career_id": career_id}
    )
    assert dag_res.status_code == 200

    # Query db directly to verify snapshot persisted
    with db.get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM roadmaps_saved WHERE student_id = ? AND career_goal_id = ?", (student_id, career_id))
        row = cursor.fetchone()
        assert row is not None
        assert row["career_goal_id"] == career_id
        assert row["completion_percentage"] >= 0.0
