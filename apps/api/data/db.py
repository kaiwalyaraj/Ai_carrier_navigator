import sqlite3
import os
import json
from datetime import datetime, timezone
from typing import Dict, List, Any, Optional

DEFAULT_DB_PATH = os.path.join(os.path.dirname(__file__), "career_navigator.db")

class Database:
    def __init__(self, db_path: Optional[str] = None):
        self.db_path = db_path or os.getenv("SQLITE_DB_PATH", DEFAULT_DB_PATH)
        self.init_db()

    def get_connection(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def init_db(self):
        """Initializes tables and seeds default demo learner profile if not already present."""
        with self.get_connection() as conn:
            cursor = conn.cursor()

            # 1. student_profiles table
            cursor.execute("""
            CREATE TABLE IF NOT EXISTS student_profiles (
                user_id TEXT PRIMARY KEY,
                full_name TEXT NOT NULL,
                current_grade INTEGER NOT NULL DEFAULT 10,
                active_stream TEXT NOT NULL DEFAULT 'Science-PCM',
                target_career_id TEXT NOT NULL DEFAULT 'role-fullstack-dev',
                study_hours_per_week INTEGER DEFAULT 5,
                active_subjects TEXT NOT NULL DEFAULT '["Mathematics", "Physics", "Computer Science", "English"]',
                updated_at TEXT NOT NULL
            );
            """)

            # 2. student_skill_states table (Proven vs Missing Audit)
            cursor.execute("""
            CREATE TABLE IF NOT EXISTS student_skill_states (
                id TEXT PRIMARY KEY,
                student_id TEXT NOT NULL,
                skill_id TEXT NOT NULL,
                status TEXT NOT NULL CHECK (status IN ('PROVEN', 'IN_PROGRESS', 'MISSING', 'SKIPPED')),
                evidence_type TEXT DEFAULT 'ACADEMIC_RECORD',
                evidence_project_id TEXT,
                verified_at TEXT NOT NULL,
                UNIQUE(student_id, skill_id)
            );
            """)

            # 3. roadmaps_saved table (Snapshots)
            cursor.execute("""
            CREATE TABLE IF NOT EXISTS roadmaps_saved (
                id TEXT PRIMARY KEY,
                student_id TEXT NOT NULL,
                career_goal_id TEXT NOT NULL,
                completion_percentage REAL NOT NULL DEFAULT 0.0,
                readiness_score REAL NOT NULL DEFAULT 0.0,
                updated_at TEXT NOT NULL,
                UNIQUE(student_id, career_goal_id)
            );
            """)

            conn.commit()

            # Seed default demo learner if empty
            cursor.execute("SELECT user_id FROM student_profiles WHERE user_id = 'demo-learner-01'")
            if not cursor.fetchone():
                now_iso = datetime.now(timezone.utc).isoformat()
                cursor.execute("""
                INSERT INTO student_profiles (user_id, full_name, current_grade, active_stream, target_career_id, study_hours_per_week, active_subjects, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    "demo-learner-01",
                    "Aarav Sharma",
                    10,
                    "Science-PCM",
                    "role-fullstack-dev",
                    5,
                    json.dumps(["Mathematics", "Physics", "Computer Science", "English"]),
                    now_iso
                ))

                # Seed initial proven skills
                default_skills = [
                    ("sk-cbse-math-10", "PROVEN", "ACADEMIC_RECORD"),
                    ("sk-cbse-phys-11", "PROVEN", "ACADEMIC_RECORD"),
                    ("sk-html-css", "IN_PROGRESS", "PROJECT_CODE")
                ]
                for skill_id, status, evidence in default_skills:
                    row_id = f"demo-learner-01-{skill_id}"
                    cursor.execute("""
                    INSERT OR REPLACE INTO student_skill_states (id, student_id, skill_id, status, evidence_type, verified_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """, (row_id, "demo-learner-01", skill_id, status, evidence, now_iso))

                conn.commit()

    def get_student_profile(self, student_id: str = "demo-learner-01") -> Optional[Dict[str, Any]]:
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM student_profiles WHERE user_id = ?", (student_id,))
            row = cursor.fetchone()
            if not row:
                return None
            data = dict(row)
            data["active_subjects"] = json.loads(data["active_subjects"])
            return data

    def update_student_profile(
        self,
        student_id: str,
        target_career_id: Optional[str] = None,
        active_stream: Optional[str] = None,
        active_subjects: Optional[List[str]] = None,
        grade: Optional[int] = None
    ) -> Dict[str, Any]:
        with self.get_connection() as conn:
            cursor = conn.cursor()
            profile = self.get_student_profile(student_id)
            if not profile:
                self.init_db()
                profile = self.get_student_profile(student_id)

            new_career = target_career_id if target_career_id is not None else profile["target_career_id"]
            new_stream = active_stream if active_stream is not None else profile["active_stream"]
            new_subjects = json.dumps(active_subjects) if active_subjects is not None else json.dumps(profile["active_subjects"])
            new_grade = grade if grade is not None else profile["current_grade"]
            now_iso = datetime.now(timezone.utc).isoformat()

            cursor.execute("""
            UPDATE student_profiles
            SET target_career_id = ?, active_stream = ?, active_subjects = ?, current_grade = ?, updated_at = ?
            WHERE user_id = ?
            """, (new_career, new_stream, new_subjects, new_grade, now_iso, student_id))
            conn.commit()
            return self.get_student_profile(student_id)

    def get_student_skills(self, student_id: str = "demo-learner-01") -> Dict[str, List[str]]:
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT skill_id, status FROM student_skill_states WHERE student_id = ?", (student_id,))
            rows = cursor.fetchall()
            proven = []
            in_progress = []
            missing = []
            skipped = []

            for r in rows:
                st = r["status"]
                s_id = r["skill_id"]
                if st == "PROVEN":
                    proven.append(s_id)
                elif st == "IN_PROGRESS":
                    in_progress.append(s_id)
                elif st == "MISSING":
                    missing.append(s_id)
                elif st == "SKIPPED":
                    skipped.append(s_id)

            return {
                "proven": proven,
                "in_progress": in_progress,
                "missing": missing,
                "skipped": skipped
            }

    def save_skill_state(
        self,
        student_id: str,
        skill_id: str,
        status: str,
        evidence_type: Optional[str] = "ACADEMIC_RECORD",
        evidence_project_id: Optional[str] = None
    ) -> Dict[str, Any]:
        with self.get_connection() as conn:
            cursor = conn.cursor()
            row_id = f"{student_id}-{skill_id}"
            now_iso = datetime.now(timezone.utc).isoformat()
            cursor.execute("""
            INSERT INTO student_skill_states (id, student_id, skill_id, status, evidence_type, evidence_project_id, verified_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(student_id, skill_id) DO UPDATE SET
                status = excluded.status,
                evidence_type = excluded.evidence_type,
                evidence_project_id = excluded.evidence_project_id,
                verified_at = excluded.verified_at
            """, (row_id, student_id, skill_id, status.upper(), evidence_type, evidence_project_id, now_iso))
            conn.commit()
            return {
                "student_id": student_id,
                "skill_id": skill_id,
                "status": status.upper(),
                "verified_at": now_iso
            }

    def save_roadmap_snapshot(
        self,
        student_id: str,
        career_id: str,
        completion_pct: float,
        readiness_score: float
    ):
        with self.get_connection() as conn:
            cursor = conn.cursor()
            row_id = f"{student_id}-{career_id}"
            now_iso = datetime.now(timezone.utc).isoformat()
            cursor.execute("""
            INSERT INTO roadmaps_saved (id, student_id, career_goal_id, completion_percentage, readiness_score, updated_at)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(student_id, career_goal_id) DO UPDATE SET
                completion_percentage = excluded.completion_percentage,
                readiness_score = excluded.readiness_score,
                updated_at = excluded.updated_at
            """, (row_id, student_id, career_id, completion_pct, readiness_score, now_iso))
            conn.commit()

# Global database singleton
db = Database()
