import pytest
from fastapi.testclient import TestClient
from apps.api.main import app
from apps.api.core.similarity import semantic_engine

client = TestClient(app)

def test_semantic_career_similarity():
    results = semantic_engine.search_careers("autonomous robotics and mechatronics control systems", top_k=3)
    assert len(results) > 0
    top_score, top_career = results[0]
    assert top_score > 0.0
    assert any(term in top_career["title"].lower() for term in ["robot", "autonomous", "system", "hardware", "engineer"])

def test_semantic_course_similarity():
    courses = semantic_engine.search_courses("calculus and linear algebra", top_k=5)
    assert len(courses) > 0
    top_score, top_course = courses[0]
    assert top_score > 0.0
    assert any(term in top_course["title"].lower() for term in ["calculus", "algebra", "math", "khan", "mit"])

def test_api_courses_search_endpoint():
    response = client.get("/api/v1/courses/search?query=python")
    assert response.status_code == 200
    courses = response.json()
    assert len(courses) > 0
    assert any("python" in c["title"].lower() or "cs50" in c["title"].lower() for c in courses)

def test_api_courses_list_endpoint():
    response = client.get("/api/v1/courses?provider=Khan_Academy")
    assert response.status_code == 200
    courses = response.json()
    assert len(courses) > 0
    assert all("khan" in c["provider"].lower() for c in courses)

def test_curiosity_intake_with_semantic_vectors():
    response = client.post(
        "/api/v1/intake/curiosity",
        json={
            "interests_text": "I love building autonomous flying drones and control sensors",
            "favorite_subjects": ["Physics", "Mathematics"],
            "disliked_subjects": []
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data["top_careers"]) >= 2
    assert len(data["extracted_competencies"]) > 0
