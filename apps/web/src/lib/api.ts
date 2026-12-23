import {
  CareerRole,
  LearningDAGResponse,
  WhatIfResponse,
  MentorChatResponse,
  CounselorStudent,
  ParentDeriskingDossier,
  OERResource,
  CuriosityIntakeResponse
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export async function runCuriosityIntake(
  interestsText: string,
  favoriteSubjects: string[],
  dislikedSubjects: string[]
): Promise<CuriosityIntakeResponse> {
  const res = await fetch(`${API_BASE}/intake/curiosity`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      interests_text: interestsText,
      favorite_subjects: favoriteSubjects,
      disliked_subjects: dislikedSubjects,
    }),
  });
  if (!res.ok) throw new Error('Failed to run curiosity intake');
  return await res.json();
}

export async function fetchCareers(domain?: string): Promise<CareerRole[]> {
  try {
    const url = domain ? `${API_BASE}/careers?domain=${encodeURIComponent(domain)}` : `${API_BASE}/careers`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch careers');
    return await res.json();
  } catch (err) {
    console.warn('API connection fallback:', err);
    return [];
  }
}

export async function generateRoadmapDAG(
  careerId: string,
  provenSkills?: string[],
  inProgressSkills?: string[],
  activeSubjects?: string[]
): Promise<LearningDAGResponse> {
  const res = await fetch(`${API_BASE}/roadmap/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: 'demo-learner-01',
      career_id: careerId,
      proven_skill_ids: provenSkills,
      in_progress_skill_ids: inProgressSkills,
      active_subjects: activeSubjects,
    }),
  });
  if (!res.ok) throw new Error('Failed to generate roadmap DAG');
  return await res.json();
}

export async function runWhatIfSimulation(
  careerId: string,
  activeSubjects: string[],
  provenSkills?: string[]
): Promise<WhatIfResponse> {
  const res = await fetch(`${API_BASE}/roadmap/what-if`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      career_id: careerId,
      active_subjects: activeSubjects,
      proven_skill_ids: provenSkills || [],
    }),
  });
  if (!res.ok) throw new Error('Failed to run What-If simulation');
  return await res.json();
}

export async function sendMentorMessage(
  goalId: string,
  message: string,
  activeSkillId?: string
): Promise<MentorChatResponse> {
  const res = await fetch(`${API_BASE}/mentor/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: 'demo-learner-01',
      goal_id: goalId,
      message,
      active_skill_id: activeSkillId,
    }),
  });
  if (!res.ok) throw new Error('Failed to send mentor message');
  return await res.json();
}

export async function fetchSkillResources(skillId: string): Promise<OERResource[]> {
  const res = await fetch(`${API_BASE}/skills/${skillId}/resources`);
  if (!res.ok) throw new Error('Failed to fetch skill resources');
  return await res.json();
}

export async function updateSkillState(
  skillId: string,
  status: 'PROVEN' | 'IN_PROGRESS' | 'MISSING' | 'SKIPPED'
) {
  const res = await fetch(`${API_BASE}/students/demo-learner-01/skills/${skillId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: 'demo-learner-01',
      skill_id: skillId,
      status,
    }),
  });
  if (!res.ok) throw new Error('Failed to update skill state');
  return await res.json();
}

export async function fetchParentDerisking(careerId: string): Promise<ParentDeriskingDossier> {
  const res = await fetch(`${API_BASE}/parent/derisking/${careerId}`);
  if (!res.ok) throw new Error('Failed to fetch parent de-risking dossier');
  return await res.json();
}

export async function fetchCounselorCohort(): Promise<CounselorStudent[]> {
  const res = await fetch(`${API_BASE}/counselor/cohort`);
  if (!res.ok) throw new Error('Failed to fetch counselor cohort');
  return await res.json();
}

export async function fetchStudentProfile(studentId: string = 'demo-learner-01') {
  try {
    const res = await fetch(`${API_BASE}/students/${studentId}/profile`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('Failed to fetch student profile:', err);
    return null;
  }
}

export async function fetchStudentSkills(studentId: string = 'demo-learner-01') {
  try {
    const res = await fetch(`${API_BASE}/students/${studentId}/skills`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('Failed to fetch student skills:', err);
    return null;
  }
}

export async function fetchCourses(provider?: string): Promise<OERResource[]> {
  try {
    const url = provider ? `${API_BASE}/courses?provider=${encodeURIComponent(provider)}` : `${API_BASE}/courses`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch courses');
    return await res.json();
  } catch (err) {
    console.warn('Failed to fetch courses:', err);
    return [];
  }
}

export async function searchCourses(query: string, provider?: string, difficulty?: string): Promise<OERResource[]> {
  try {
    let url = `${API_BASE}/courses/search?query=${encodeURIComponent(query)}`;
    if (provider) url += `&provider=${encodeURIComponent(provider)}`;
    if (difficulty) url += `&difficulty=${encodeURIComponent(difficulty)}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to search courses');
    return await res.json();
  } catch (err) {
    console.warn('Failed to search courses:', err);
    return [];
  }
}

