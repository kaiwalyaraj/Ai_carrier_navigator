import math
import re
from collections import Counter
from typing import List, Dict, Any, Optional, Tuple
from apps.api.data.seed_data import CAREER_ROLES, COMPETENCIES, OER_RESOURCES

STOPWORDS = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are",
    "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but",
    "by", "could", "did", "do", "does", "doing", "down", "during", "each", "few", "for", "from",
    "further", "had", "has", "have", "having", "he", "her", "here", "hers", "herself", "him",
    "himself", "his", "how", "i", "if", "in", "into", "is", "it", "its", "itself", "just", "me",
    "more", "most", "my", "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or",
    "other", "ought", "our", "ours", "ourselves", "out", "over", "own", "same", "she", "should",
    "so", "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves", "then",
    "there", "these", "they", "this", "those", "through", "to", "too", "under", "until", "up",
    "very", "was", "we", "were", "what", "when", "where", "which", "while", "who", "whom", "why",
    "with", "would", "you", "your", "yours", "yourself", "yourselves", "want", "like", "love", "learning"
}

SYNONYMS = {
    "astro": ["astrophysics", "astronomy", "space", "cosmology", "orbital", "relativity", "planetary"],
    "space": ["astronomy", "astrophysics", "satellite", "propulsion", "rocket", "orbit"],
    "robot": ["robotics", "mechatronics", "ros2", "hardware", "arduino", "stm32", "automation", "actuator"],
    "drone": ["uav", "autonomous", "robotics", "navigation", "flight", "quadcopter"],
    "bio": ["biology", "genomics", "dna", "crispr", "bioinformatics", "molecular", "biomedical"],
    "gene": ["genetics", "dna", "crispr", "genomics", "sequencing", "biotech"],
    "ai": ["machine learning", "deep learning", "neural", "llm", "transformers", "pytorch", "artificial intelligence"],
    "ml": ["machine learning", "ai", "model", "prediction", "data science"],
    "web": ["frontend", "backend", "fullstack", "react", "html", "javascript", "developer", "api"],
    "code": ["programming", "developer", "software", "python", "javascript", "engineer"],
    "quant": ["quantitative", "finance", "algorithmic", "trading", "fintech", "econometrics", "portfolio"],
    "money": ["finance", "economics", "fintech", "banking", "investment"],
    "design": ["ui", "ux", "figma", "interface", "interaction", "visual", "creative"],
    "security": ["cybersecurity", "penetration", "cryptography", "zero trust", "firewall", "defense"],
    "clean": ["cleantech", "renewable", "solar", "battery", "sustainability", "energy", "climate"],
    "energy": ["battery", "cleantech", "grid", "power", "renewable", "electric vehicle"]
}

class SemanticSearchEngine:
    def __init__(self):
        self._build_indexes()

    def _tokenize(self, text: str) -> List[str]:
        cleaned = re.sub(r"[^a-zA-Z0-9\s]", " ", text.lower())
        tokens = [w for w in cleaned.split() if len(w) >= 2 and w not in STOPWORDS]
        expanded = list(tokens)

        # Synonym expansion
        for t in tokens:
            for root, syn_list in SYNONYMS.items():
                if root in t or t in root:
                    expanded.extend(syn_list[:3])

        return expanded

    def _compute_tf_vector(self, tokens: List[str]) -> Dict[str, float]:
        counts = Counter(tokens)
        total = max(1, len(tokens))
        return {term: count / total for term, count in counts.items()}

    def _cosine_similarity(self, vec1: Dict[str, float], vec2: Dict[str, float]) -> float:
        intersection = set(vec1.keys()) & set(vec2.keys())
        dot = sum(vec1[k] * vec2[k] for k in intersection)
        norm1 = math.sqrt(sum(v * v for v in vec1.values()))
        norm2 = math.sqrt(sum(v * v for v in vec2.values()))
        if norm1 == 0 or norm2 == 0:
            return 0.0
        return dot / (norm1 * norm2)

    def _build_indexes(self):
        # Index Careers
        self.career_docs = []
        for c in CAREER_ROLES:
            text = f"{c['title']} {c['domain_category']} {c['day_in_the_life_desc']} {' '.join(c.get('required_high_school_subjects', []))} {' '.join(c.get('degree_options', []))}"
            tokens = self._tokenize(text)
            self.career_docs.append({
                "id": c["id"],
                "data": c,
                "vector": self._compute_tf_vector(tokens)
            })

        # Index OER Resources
        self.course_docs = []
        for r in OER_RESOURCES:
            text = f"{r['title']} {r['provider']} {r['format_type']} {r['difficulty_level']} {r.get('description', '')}"
            tokens = self._tokenize(text)
            self.course_docs.append({
                "id": r["id"],
                "data": r,
                "vector": self._compute_tf_vector(tokens)
            })

        # Index Competencies
        self.skill_docs = []
        for k in COMPETENCIES:
            text = f"{k['title']} {k['domain']} {k['description']}"
            tokens = self._tokenize(text)
            self.skill_docs.append({
                "id": k["id"],
                "data": k,
                "vector": self._compute_tf_vector(tokens)
            })

    def search_careers(self, query: str, top_k: int = 5) -> List[Tuple[float, Dict[str, Any]]]:
        q_tokens = self._tokenize(query)
        q_vec = self._compute_tf_vector(q_tokens)
        scored = []
        for doc in self.career_docs:
            sim = self._cosine_similarity(q_vec, doc["vector"])
            # Boost exact title match
            if query.lower() in doc["data"]["title"].lower():
                sim += 0.5
            scored.append((sim, doc["data"]))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [(score, data) for score, data in scored[:top_k] if score > 0.0] or [(0.1, self.career_docs[0]["data"])]

    def search_courses(
        self,
        query: str,
        provider: Optional[str] = None,
        difficulty: Optional[str] = None,
        top_k: int = 12
    ) -> List[Tuple[float, Dict[str, Any]]]:
        q_tokens = self._tokenize(query)
        q_vec = self._compute_tf_vector(q_tokens)
        scored = []

        for doc in self.course_docs:
            r = doc["data"]
            if provider and provider.lower() not in r["provider"].lower():
                continue
            if difficulty and difficulty.lower() != r["difficulty_level"].lower():
                continue

            sim = self._cosine_similarity(q_vec, doc["vector"])
            if query.lower() in r["title"].lower():
                sim += 0.4
            if query.lower() in r["provider"].lower():
                sim += 0.2

            scored.append((sim, r))

        scored.sort(key=lambda x: x[0], reverse=True)
        return scored[:top_k]

    def search_skills(self, query: str, top_k: int = 6) -> List[Tuple[float, Dict[str, Any]]]:
        q_tokens = self._tokenize(query)
        q_vec = self._compute_tf_vector(q_tokens)
        scored = []

        for doc in self.skill_docs:
            sim = self._cosine_similarity(q_vec, doc["vector"])
            if query.lower() in doc["data"]["title"].lower():
                sim += 0.4
            scored.append((sim, doc["data"]))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [(score, data) for score, data in scored[:top_k] if score > 0.0]

# Global singleton
semantic_engine = SemanticSearchEngine()
