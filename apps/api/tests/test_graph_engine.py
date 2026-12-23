import pytest
import networkx as nx
from apps.api.graph.engine import GraphEngine

def test_master_graph_is_strictly_dag():
    """TDD Gate: Asserts the Master Knowledge Graph has ZERO circular prerequisite loops."""
    engine = GraphEngine()
    assert nx.is_directed_acyclic_graph(engine.master_graph) is True
    assert len(engine.master_graph.nodes) > 30
    assert len(engine.master_graph.edges) > 30

def test_generate_personalized_dag_fullstack():
    """Asserts CT-A* generates valid reverse ancestor DAG with critical path and next best skill."""
    engine = GraphEngine()
    result = engine.generate_personalized_dag(
        career_id="role-fullstack-dev",
        student_proven_skills=["sk-cbse-math-10", "sk-html-css"],
        student_in_progress_skills=["sk-js-foundations"]
    )

    assert result.target_career.id == "role-fullstack-dev"
    assert len(result.nodes) > 0
    assert len(result.edges) > 0
    assert result.critical_path is not None
    assert len(result.critical_path) > 0
    assert result.completion_percentage > 0
    assert len(result.flowchart_categories) == 4
    assert len(result.milestone_checklist) > 0

    # Ensure proven nodes are marked proven
    proven_nodes = [n for n in result.nodes if n.id in ["sk-cbse-math-10", "sk-html-css"]]
    for pn in proven_nodes:
        assert pn.status == "proven"

def test_all_careers_have_valid_pathway():
    """Ensures every seeded career role can be resolved into a valid learning DAG."""
    engine = GraphEngine()
    for career_id in engine.careers_by_id:
        dag = engine.generate_personalized_dag(career_id=career_id)
        assert dag.target_career.id == career_id
        assert len(dag.nodes) >= 2
        assert dag.readiness_score >= 0.0
