# Backend & Database Schema Document
## AI Career Navigator — Trajectory & Skill-Gap Mapping Platform

**Document Version:** 1.0.0  
**Status:** Approved Database Architecture  
**Database Engines:** PostgreSQL 16 (Relational & Vector via `pgvector`) + Neo4j / Apache AGE (Graph Ontology)  

---

## 1. Relational Database Schema (PostgreSQL 16)

```
                            ENTITY-RELATIONSHIP DIAGRAM
                            
      ┌──────────────────┐           ┌──────────────────┐
      │  tenants_schools │◄──────────┤      users       │
      └──────────────────┘           └────────┬─────────┘
                                              │ 1:1
                                     ┌────────▼─────────┐
                                     │ student_profiles │
                                     └────────┬─────────┘
                                              │
         ┌──────────────────┬─────────────────┼──────────────────┐
         │ 1:N              │ 1:N             │ 1:N              │ 1:N
┌────────▼─────────┐ ┌──────▼──────────┐ ┌────▼─────────────┐ ┌──▼──────────────┐
│ academic_records │ │student_skill_   │ │ projects_evidence│ │ roadmaps_saved   │
│ (Subject Grades) │ │  states (Audit) │ │ (Portfolio)      │ │ (DAG Snapshots)  │
└──────────────────┘ └──────┬──────────┘ └──────────────────┘ └──────────────────┘
                            │
                   ┌────────▼────────────┐
                   │ competencies_skills │
                   └────────┬────────────┘
                            │ N:N
                   ┌────────▼────────────┐
                   │    oer_resources    │
                   │ (Khan, NPTEL Embed) │
                   └─────────────────────┘
```

---

### 1.1 Complete PostgreSQL DDL (SQL Script)

```sql
-- Enable Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. Schools & Educational Institutions
CREATE TABLE tenants_schools (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    board_type VARCHAR(50) NOT NULL CHECK (board_type IN ('CBSE', 'ICSE', 'IB', 'STATE', 'CAMBRIDGE', 'AP')),
    country_code VARCHAR(3) DEFAULT 'IND',
    available_streams JSONB NOT NULL DEFAULT '["Science-PCM", "Science-PCB", "Commerce", "Humanities"]',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Core User Identity & Authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    school_id UUID REFERENCES tenants_schools(id) ON DELETE SET NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('STUDENT', 'COUNSELOR', 'PARENT', 'ADMIN')),
    full_name VARCHAR(150) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Student Profile & Trajectory Settings
CREATE TABLE student_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    current_grade INT NOT NULL CHECK (current_grade BETWEEN 8 AND 12),
    active_stream VARCHAR(100), -- Nullable for Grade 9/10 undecided students
    target_career_id UUID,     -- Active Goal node reference
    curiosity_vector vector(384), -- Semantic embedding of student hobbies & interests
    onboarding_mode VARCHAR(20) CHECK (onboarding_mode IN ('CURIOSITY', 'GOAL_FIRST', 'STREAM_LOCKED')),
    study_hours_per_week INT DEFAULT 5,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Historical Academic Records (School Evidence)
CREATE TABLE academic_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES student_profiles(user_id) ON DELETE CASCADE,
    subject_name VARCHAR(100) NOT NULL,
    score_percentage NUMERIC(5, 2) NOT NULL CHECK (score_percentage BETWEEN 0 AND 100),
    academic_year VARCHAR(10) NOT NULL,
    is_verified_by_school BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Atomic Competencies & Skills Taxonomy
CREATE TABLE competencies_skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(150) NOT NULL,
    domain VARCHAR(50) NOT NULL, -- e.g. 'MATHEMATICS', 'COMPUTER_SCIENCE', 'BIOLOGY'
    bloom_level INT DEFAULT 1 CHECK (bloom_level BETWEEN 1 AND 6),
    description TEXT NOT NULL,
    skill_vector vector(384)
);

-- 6. Student Skill Audit (Proven vs. Missing)
CREATE TABLE student_skill_states (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES student_profiles(user_id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES competencies_skills(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'MISSING' CHECK (status IN ('PROVEN', 'IN_PROGRESS', 'MISSING', 'SKIPPED')),
    evidence_type VARCHAR(50) CHECK (evidence_type IN ('ACADEMIC_RECORD', 'PROJECT_CODE', 'DIAGNOSTIC_QUIZ')),
    verified_at TIMESTAMPTZ,
    UNIQUE(student_id, skill_id)
);

-- 7. Evidence Projects (Hands-on Green Nodes)
CREATE TABLE projects_evidence (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES student_profiles(user_id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL, -- e.g. "API-backed Portfolio", "Task Tracker Web App"
    repo_url TEXT,
    live_demo_url TEXT,
    tech_stack JSONB DEFAULT '[]',
    is_completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ
);

-- 8. Career Roles & 10-Year Labor Market Intelligence
CREATE TABLE career_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(150) NOT NULL, -- e.g. "Full-stack Developer", "Robotics Systems Architect"
    domain_category VARCHAR(100) NOT NULL,
    emerging_score NUMERIC(3, 1) DEFAULT 8.0, -- 1.0 to 10.0
    ai_resilience_score NUMERIC(3, 1) NOT NULL, -- 1.0 to 10.0
    projected_10yr_growth_pct NUMERIC(5, 2) NOT NULL, -- e.g. 26.50%
    salary_entry_usd INT NOT NULL,
    salary_mid_usd INT NOT NULL,
    salary_senior_usd INT NOT NULL,
    day_in_the_life_desc TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Open Educational Resources (OER Catalog with Vector Embeddings)
CREATE TABLE oer_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_id UUID REFERENCES competencies_skills(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    provider VARCHAR(50) NOT NULL CHECK (provider IN ('KHAN_ACADEMY', 'NPTEL', 'MIT_OCW', 'FREECODECAMP', 'HARVARD_CS50', 'OPENSTAX', 'YOUTUBE_EDU')),
    deep_link_url TEXT NOT NULL,
    duration_hours NUMERIC(4, 1) NOT NULL,
    format_type VARCHAR(50) NOT NULL CHECK (format_type IN ('VIDEO_SERIES', 'INTERACTIVE_SANDBOX', 'TEXTBOOK', 'PROJECT_TUTORIAL')),
    difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
    embedding vector(384), -- For semantic searching against student skill gaps
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Saved Roadmap DAG Snapshots
CREATE TABLE roadmaps_saved (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES student_profiles(user_id) ON DELETE CASCADE,
    career_goal_id UUID NOT NULL REFERENCES career_roles(id) ON DELETE CASCADE,
    dag_topology JSONB NOT NULL, -- Serialized NetworkX DAG (nodes, edges, critical_path)
    completion_percentage NUMERIC(5, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Optimized Performance Indexes
CREATE INDEX idx_student_skill_lookup ON student_skill_states(student_id, status);
CREATE INDEX idx_oer_skill ON oer_resources(skill_id);
CREATE INDEX idx_oer_vector_hnsw ON oer_resources USING hnsw (embedding vector_cosine_ops);
```

---

## 2. Graph Database Schema (Neo4j / Cypher)

The Graph Database maintains the real-world semantic ontology connecting curriculum subjects, skills, projects, and target careers.

```
       (:Subject) ──────────[:CULTIVATES]──────────► (:Skill)
           │                                            ▲
           │                                            │ [:PROVES]
  [:QUALIFIES_FOR]                                      │
           │                                      (:Project)
           ▼                                            ▲
   (:DegreeProgram)                                     │
           │                                      [:TEACHES]
      [:LEADS_TO]                                       │
           ▼                                            │
      (:CareerRole)                               (:Resource)
```

### 2.1 Node Labels & Schema
* **`(:Subject {id, name, board, grade})`**
* **`(:Skill {id, slug, name, bloom_level, category})`**
* **`(:DegreeProgram {id, title, duration_years, stream_prereq})`**
* **`(:CareerRole {id, title, domain, ai_resilience})`**
* **`(:Project {id, title, difficulty})`**
* **`(:Resource {id, title, provider, duration_hrs})`**

### 2.2 Edge Types & Constraints
* **`(:Subject)-[:CULTIVATES {mastery_weight: Float}]->(:Skill)`**
* **`(:Skill)-[:PREREQUISITE_FOR {is_mandatory: Boolean, min_grade: Int}]->(:Skill)`**
* **`(:Project)-[:PROVES {confidence: Float}]->(:Skill)`**
* **`(:Resource)-[:TEACHES {pedagogy_score: Float}]->(:Skill)`**
* **`(:Subject)-[:QUALIFIES_FOR]->(:DegreeProgram)`**
* **`(:DegreeProgram)-[:LEADS_TO {placement_strength: Float}]->(:CareerRole)`**

---

### 2.3 Essential Production Cypher Queries

#### Query 1: Reverse Pathfinding (From Target Career to High School Prerequisites)
```cypher
MATCH path = (role:CareerRole {slug: $career_slug})<-[:LEADS_TO]-(deg:DegreeProgram)
             <-[:QUALIFIES_FOR]-(sub:Subject)
RETURN deg.title AS Degree, 
       collect(sub.name) AS RequiredHighSchoolSubjects;
```

#### Query 2: Extracting Missing Skill Gaps for Active Student
```cypher
MATCH (role:CareerRole {slug: $career_slug})-[:REQUIRES_COMPETENCY*1..4]->(skill:Skill)
WHERE NOT skill.id IN $proven_skill_ids
OPTIONAL MATCH (skill)<-[:TEACHES]-(res:Resource)
RETURN skill.name AS MissingSkill, 
       skill.bloom_level AS Difficulty,
       collect({title: res.title, provider: res.provider, url: res.deep_link_url}) AS RecommendedCourses;
```

#### Query 3: Pivot Radius (Finding Adjacent Careers with 70%+ Overlap)
```cypher
MATCH (target:CareerRole {slug: $career_slug})-[:REQUIRES_COMPETENCY]->(skill:Skill)
WITH target, count(skill) AS target_skill_count, collect(skill) AS target_skills
MATCH (adjacent:CareerRole)-[:REQUIRES_COMPETENCY]->(adj_skill:Skill)
WHERE adjacent <> target AND adj_skill IN target_skills
WITH adjacent, target_skill_count, count(adj_skill) AS common_skill_count
WHERE (toFloat(common_skill_count) / target_skill_count) >= 0.70
RETURN adjacent.title AS PivotRole, 
       adjacent.ai_resilience_score AS Resilience,
       round((toFloat(common_skill_count) / target_skill_count) * 100) AS OverlapPercentage
ORDER BY OverlapPercentage DESC LIMIT 3;
```

---

## 3. Pydantic V2 Schemas (FastAPI Type Contracts)

```python
from pydantic import BaseModel, HttpUrl, Field
from typing import List, Optional
from uuid import UUID
from datetime import datetime

class SkillStateUpdateDTO(BaseModel):
    skill_id: UUID
    status: str = Field(pattern="^(PROVEN|IN_PROGRESS|MISSING|SKIPPED)$")
    evidence_type: Optional[str] = None
    evidence_project_id: Optional[UUID] = None

class OERResourceCardDTO(BaseModel):
    id: UUID
    title: str
    provider: str
    deep_link_url: HttpUrl
    duration_hours: float
    format_type: str
    is_free: bool = True

class CareerDossierDTO(BaseModel):
    id: UUID
    title: str
    domain: str
    growth_10yr_pct: float
    ai_resilience_score: float = Field(ge=1.0, le=10.0)
    salary_entry_usd: int
    salary_mid_usd: int
    day_in_the_life: str
    pivot_options: List[dict]

class DAGNodeDTO(BaseModel):
    id: str
    label: str
    type: str  # 'person', 'skill', 'project', 'resource', 'goal'
    status: str  # 'proven', 'missing', 'recommended'
    metadata: dict

class DAGEdgeDTO(BaseModel):
    id: str
    source: str
    target: str
    is_critical_path: bool = False

class LearningDAGResponseDTO(BaseModel):
    target_career: str
    completion_percentage: float
    nodes: List[DAGNodeDTO]
    edges: List[DAGEdgeDTO]
    critical_path: List[str]
    next_best_skill: Optional[DAGNodeDTO]
```
