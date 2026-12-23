export interface OERResource {
  id: string;
  title: string;
  provider: string;
  deep_link_url: string;
  duration_hours: number;
  format_type: string;
  difficulty_level: string;
  is_free: boolean;
  description?: string;
}

export interface Competency {
  id: string;
  slug: string;
  title: string;
  domain: string;
  bloom_level: number;
  description: string;
  resources: OERResource[];
}

export interface PivotOption {
  role_id: string;
  title: string;
  domain: string;
  overlap_pct: number;
  pivot_time_months: number;
  ai_resilience_score: number;
}

export interface CareerRole {
  id: string;
  slug: string;
  title: string;
  domain_category: string;
  emerging_score: number;
  ai_resilience_score: number;
  projected_10yr_growth_pct: number;
  salary_entry_usd: number;
  salary_mid_usd: number;
  salary_senior_usd: number;
  day_in_the_life_desc: string;
  required_streams: string[];
  required_high_school_subjects: string[];
  degree_options: string[];
  key_competency_ids: string[];
  key_project_ids: string[];
  pivot_options: PivotOption[];
}

export interface DAGNode {
  id: string;
  label: string;
  type: 'person' | 'skill' | 'project' | 'resource' | 'goal' | 'subject' | 'degree';
  status: 'proven' | 'in_progress' | 'missing' | 'recommended' | 'target_goal' | 'locked';
  bloom_level?: number;
  domain?: string;
  category?: string;
  metadata?: Record<string, any>;
  x?: number;
  y?: number;
}

export interface DAGEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  is_critical_path: boolean;
  weight: number;
}

export interface MilestoneItem {
  step_number: string;
  title: string;
  type: string;
  status: 'proven' | 'in_progress' | 'missing';
  estimated_hours: number;
  resource_provider?: string;
  resource_url?: string;
}

export interface FlowchartCategory {
  category_id: string;
  title: string;
  color: string;
  nodes: DAGNode[];
}

export interface LearningDAGResponse {
  target_career: CareerRole;
  completion_percentage: number;
  readiness_score: number;
  nodes: DAGNode[];
  edges: DAGEdge[];
  critical_path: string[];
  next_best_skill?: DAGNode;
  topological_sequence: string[];
  flowchart_categories: FlowchartCategory[];
  milestone_checklist: MilestoneItem[];
}

export interface WhatIfResponse {
  career_id: string;
  is_qualified: boolean;
  qualification_pct: number;
  missing_prerequisites: string[];
  unlocked_branches: string[];
  locked_branches: string[];
  delta_effort_hours: number;
  suggested_bridge_steps: string[];
}

export interface MentorChatResponse {
  reply: string;
  persona_title: string;
  referenced_node_ids: string[];
  recommended_action?: string;
  free_resource_suggestion?: OERResource;
}

export interface CounselorStudent {
  id: string;
  name: string;
  grade: number;
  stream: string;
  target_goal: string;
  readiness_pct: number;
  at_risk: boolean;
  risk_reason?: string;
  last_active: string;
}

export interface ParentDeriskingDossier {
  career: CareerRole;
  automation_resilience_breakdown: {
    score: number;
    tier: string;
    human_factors: string[];
  };
  degree_roi_analysis: {
    median_starting_salary: string;
    ten_year_upside: string;
    growth_forecast: string;
  };
  pivot_safety_net: PivotOption[];
  zero_cost_learning_hours: number;
  parent_action_items: string[];
}

export interface CuriosityIntakeResponse {
  extracted_competencies: string[];
  recommended_streams: string[];
  top_careers: CareerRole[];
}
