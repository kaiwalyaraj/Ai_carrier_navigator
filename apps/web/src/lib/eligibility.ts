import { CareerRole } from '@/types';

export interface StreamConfig {
  id: string;
  category: 'Science' | 'Commerce' | 'Humanities';
  label: string;
  defaultSubjects: string[];
  description: string;
}

export const STREAM_CONFIGS: Record<string, StreamConfig> = {
  'Science-PCM': {
    id: 'Science-PCM',
    category: 'Science',
    label: 'Science (Physics, Chem, Math)',
    defaultSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'],
    description: 'Engineering, Computing, Space & Robotics track',
  },
  'Science-PCB': {
    id: 'Science-PCB',
    category: 'Science',
    label: 'Science (Physics, Chem, Bio)',
    defaultSubjects: ['Biology', 'Chemistry', 'Physics', 'English'],
    description: 'Biotech, Genetics & Medicine track',
  },
  'Science-PCMB': {
    id: 'Science-PCMB',
    category: 'Science',
    label: 'Science (PCMB Full Spectrum)',
    defaultSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
    description: 'Biomedical Engineering & Bio-computation track',
  },
  'Commerce-with-Math': {
    id: 'Commerce-with-Math',
    category: 'Commerce',
    label: 'Commerce with Mathematics',
    defaultSubjects: ['Mathematics', 'Accountancy', 'Economics', 'Business Studies', 'English'],
    description: 'Fintech, Quantitative Economics & Business Analytics',
  },
  'Commerce': {
    id: 'Commerce',
    category: 'Commerce',
    label: 'Commerce (Standard)',
    defaultSubjects: ['Accountancy', 'Economics', 'Business Studies', 'English'],
    description: 'Corporate Management, Strategy & Finance',
  },
  'Humanities-with-Design': {
    id: 'Humanities-with-Design',
    category: 'Humanities',
    label: 'Humanities with Design & Fine Arts',
    defaultSubjects: ['Design / Fine Arts', 'English', 'Psychology'],
    description: 'UI/UX Design, Creative Tech & Spatial Media',
  },
  'Humanities-with-Economics': {
    id: 'Humanities-with-Economics',
    category: 'Humanities',
    label: 'Humanities with Economics & Math',
    defaultSubjects: ['Economics', 'Mathematics', 'English', 'Business Studies'],
    description: 'Behavioral Economics & Climate Policy',
  },
  'Humanities-with-Law': {
    id: 'Humanities-with-Law',
    category: 'Humanities',
    label: 'Humanities with Legal Studies',
    defaultSubjects: ['Legal Studies', 'English', 'Economics'],
    description: 'Computational Law & AI Governance',
  },
};

/**
 * Returns default high school subjects associated with a stream name.
 */
export function getStreamDefaultSubjects(streamName: string): string[] {
  const match = STREAM_CONFIGS[streamName];
  if (match) return [...match.defaultSubjects];

  // Fuzzy match fallback
  if (streamName.includes('PCB')) return [...STREAM_CONFIGS['Science-PCB'].defaultSubjects];
  if (streamName.includes('Commerce')) return [...STREAM_CONFIGS['Commerce-with-Math'].defaultSubjects];
  if (streamName.includes('Humanities')) return [...STREAM_CONFIGS['Humanities-with-Design'].defaultSubjects];
  return [...STREAM_CONFIGS['Science-PCM'].defaultSubjects];
}

/**
 * Evaluates whether a student with active high school subjects is eligible for a career.
 * Based on concrete required subjects, not simply stream string matching.
 */
export function isCareerEligible(career: CareerRole, activeSubjects: string[]): boolean {
  if (!career) return false;
  const reqs = career.required_high_school_subjects || [];
  if (reqs.length === 0) return true;
  return reqs.every((subj) => activeSubjects.includes(subj));
}

/**
 * Returns the missing required subjects for a career given the active subjects.
 */
export function getCareerMissingSubjects(career: CareerRole, activeSubjects: string[]): string[] {
  if (!career) return [];
  const reqs = career.required_high_school_subjects || [];
  return reqs.filter((subj) => !activeSubjects.includes(subj));
}

/**
 * Finds the top eligible career for a given set of active subjects.
 */
export function getTopEligibleCareer(
  careers: CareerRole[],
  activeSubjects: string[],
  preferredCategory?: string
): CareerRole | null {
  const eligible = careers.filter((c) => isCareerEligible(c, activeSubjects));
  if (eligible.length === 0) return careers[0] || null;

  if (preferredCategory) {
    const categoryMatch = eligible.find((c) =>
      c.domain_category.toLowerCase().includes(preferredCategory.toLowerCase())
    );
    if (categoryMatch) return categoryMatch;
  }

  // Sort by highest emerging_score / ai_resilience_score
  return eligible.sort((a, b) => b.emerging_score - a.emerging_score)[0];
}
