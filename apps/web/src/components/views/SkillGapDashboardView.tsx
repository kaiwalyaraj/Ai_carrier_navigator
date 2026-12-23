'use client';

import React, { useState } from 'react';
import { CareerRole, LearningDAGResponse, DAGNode } from '@/types';
import {
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Code2,
  Sparkles,
  Layers,
  GraduationCap,
  ExternalLink,
  Target,
  Zap,
  Lock,
  Unlock,
} from 'lucide-react';
import { formatSalaryRangeINR } from '@/lib/salary';

interface SkillGapDashboardViewProps {
  career: CareerRole;
  dagData: LearningDAGResponse | null;
  studentName: string;
  grade: number;
  stream: string;
  activeSubjects: string[];
  provenSkillIds: string[];
  inProgressSkillIds: string[];
  onNavigateToRoadmapTopic: (nodeId: string) => void;
  onOpenWhatIf: () => void;
}

export const SkillGapDashboardView: React.FC<SkillGapDashboardViewProps> = ({
  career,
  dagData,
  studentName,
  grade,
  stream,
  activeSubjects,
  provenSkillIds,
  inProgressSkillIds,
  onNavigateToRoadmapTopic,
  onOpenWhatIf,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'missing' | 'proven' | 'in_progress'>('all');

  // Extract all nodes from active DAG
  const allNodes = dagData?.nodes || [];
  const skillNodes = allNodes.filter((n) => n.type === 'skill');
  const projectNodes = allNodes.filter((n) => n.type === 'project');

  // Actual verified numbers
  const provenCount = skillNodes.filter((n) => n.status === 'proven').length;
  const inProgressCount = skillNodes.filter((n) => n.status === 'in_progress').length;
  const missingCount = skillNodes.filter((n) => n.status === 'missing' || n.status === 'locked' || n.status === 'recommended').length;
  const totalSkillsCount = skillNodes.length;

  // Real verified readiness calculation
  const verifiedProficiencyPct = totalSkillsCount > 0
    ? Math.round((provenCount / totalSkillsCount) * 100)
    : 0;

  // Check subject prerequisites against active subjects
  const requiredSubjects = career.required_high_school_subjects || [];
  const missingSubjects = requiredSubjects.filter((s) => !activeSubjects.includes(s));
  const isSubjectQualified = missingSubjects.length === 0;

  // Topological Critical Path blockers identification
  const criticalPathIds = new Set(dagData?.critical_path || []);
  const edgeTargetMap = new Map<string, string[]>();
  dagData?.edges.forEach((e) => {
    if (!edgeTargetMap.has(e.source)) edgeTargetMap.set(e.source, []);
    edgeTargetMap.get(e.source)!.push(e.target);
  });

  // Filter skills based on tab
  const displayedSkills = skillNodes.filter((node) => {
    if (filterType === 'proven') return node.status === 'proven';
    if (filterType === 'in_progress') return node.status === 'in_progress';
    if (filterType === 'missing') return node.status !== 'proven' && node.status !== 'in_progress';
    return true;
  });

  // Separate missing skills into Critical Path Blockers vs Advanced Leaf Skills
  const missingSkills = skillNodes.filter((n) => n.status !== 'proven' && n.status !== 'in_progress');
  const criticalBlockers = missingSkills.filter((n) => criticalPathIds.has(n.id) || (edgeTargetMap.get(n.id)?.length || 0) > 0);
  const electiveGaps = missingSkills.filter((n) => !criticalBlockers.includes(n));

  return (
    <div className="w-full space-y-6 text-left select-none">
      {/* Target Career Benchmark Header */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Target Benchmark: {career.domain_category}
              </span>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                Learner: {studentName} (Grade {grade} • {stream})
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {career.title} Skill-Gap Audit
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Real-time audit comparing your demonstrated student proficiencies and high school curriculum against verified industry competency standards.
            </p>
          </div>

          {/* Quick Metrics Badge Group */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Salary Range (INR)</div>
              <div className="text-xs font-black text-slate-900 mt-0.5 font-mono">
                {formatSalaryRangeINR(career.salary_entry_usd, career.salary_senior_usd, { compact: true })}
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">10-Yr Growth</div>
              <div className="text-xs font-black text-emerald-600 mt-0.5 font-mono flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+{career.projected_10yr_growth_pct}%</span>
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Resilience</div>
              <div className="text-xs font-black text-indigo-600 mt-0.5 font-mono flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{career.ai_resilience_score}/10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Verification Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 pt-1">
          {/* Readiness Score */}
          <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider">Demonstrated Mastery</span>
              <Target className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-indigo-700 font-mono">
                {verifiedProficiencyPct}%
              </div>
              <div className="w-full h-1.5 bg-indigo-200 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${verifiedProficiencyPct}%` }}
                />
              </div>
              <div className="text-[10px] text-indigo-600 font-medium mt-1.5">
                {provenCount} of {totalSkillsCount} required competencies proven
              </div>
            </div>
          </div>

          {/* Academic Prerequisite Stream Check */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            isSubjectQualified ? 'bg-emerald-50/50 border-emerald-100' : 'bg-amber-50/50 border-amber-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">Curriculum Eligibility</span>
              {isSubjectQualified ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              )}
            </div>
            <div className="mt-2">
              <div className={`text-base font-black ${isSubjectQualified ? 'text-emerald-700' : 'text-amber-800'}`}>
                {isSubjectQualified ? '100% Eligible' : `${missingSubjects.length} Subject Gaps`}
              </div>
              <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                {isSubjectQualified
                  ? 'All required high school electives present in active profile.'
                  : `Missing: ${missingSubjects.join(', ')}`}
              </p>
              {!isSubjectQualified && (
                <button
                  onClick={onOpenWhatIf}
                  className="mt-2 text-[10px] font-bold text-amber-800 hover:text-amber-900 underline flex items-center space-x-1"
                >
                  <span>Simulate in What-If Switchboard</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Critical Path Gaps */}
          <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-rose-900 uppercase tracking-wider">Critical Path Blockers</span>
              <Lock className="w-4 h-4 text-rose-600" />
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-rose-700 font-mono">
                {criticalBlockers.length}
              </div>
              <p className="text-[10px] text-rose-600 mt-1 leading-relaxed">
                Foundational prerequisites that must be completed before downstream topics unlock.
              </p>
            </div>
          </div>

          {/* Portfolio Evidence Artifacts */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Required Evidence Projects</span>
              <Code2 className="w-4 h-4 text-slate-600" />
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-slate-800 font-mono">
                {projectNodes.length}
              </div>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                Hands-on evidence artifacts required to prove competence to hiring teams.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prioritized Gaps & Actionable Learning Roadmap Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Prioritized Competency Audit Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Competency Requirements & Gap Breakdown
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any topic to view its detailed curriculum and launch the interactive node in the roadmap.
                </p>
              </div>

              {/* Status Filters */}
              <div className="flex items-center space-x-1.5 p-1 bg-slate-100 rounded-xl text-[11px] font-bold">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    filterType === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All ({totalSkillsCount})
                </button>
                <button
                  onClick={() => setFilterType('missing')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    filterType === 'missing' ? 'bg-white text-rose-700 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Missing Gaps ({missingCount})
                </button>
                <button
                  onClick={() => setFilterType('in_progress')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    filterType === 'in_progress' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  In Progress ({inProgressCount})
                </button>
                <button
                  onClick={() => setFilterType('proven')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    filterType === 'proven' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Proven ({provenCount})
                </button>
              </div>
            </div>

            {/* Competencies List */}
            <div className="space-y-2.5">
              {displayedSkills.map((node) => {
                const isProven = node.status === 'proven';
                const isInProgress = node.status === 'in_progress';
                const isBlocker = criticalBlockers.some((b) => b.id === node.id);

                return (
                  <div
                    key={node.id}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isProven
                        ? 'bg-emerald-50/30 border-emerald-200'
                        : isInProgress
                        ? 'bg-indigo-50/30 border-indigo-200'
                        : isBlocker
                        ? 'bg-rose-50/20 border-rose-200 hover:border-rose-300'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                          isProven
                            ? 'bg-emerald-100 text-emerald-800'
                            : isInProgress
                            ? 'bg-indigo-100 text-indigo-800'
                            : isBlocker
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {isProven ? 'Mastered / Proven' : isInProgress ? 'In Progress' : isBlocker ? 'Critical Prerequisite' : 'Skill Gap'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Bloom L{node.bloom_level || 3} • {node.domain || node.category || 'Core'}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-slate-900">
                        {node.label}
                      </h3>
                      {isBlocker && !isProven && (
                        <p className="text-[10px] text-rose-600 font-medium">
                          ⚠ Blocks downstream topics: Unlocks {edgeTargetMap.get(node.id)?.length || 1} downstream modules.
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => onNavigateToRoadmapTopic(node.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 self-start sm:self-center shrink-0 ${
                        isProven
                          ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs'
                      }`}
                    >
                      <span>{isProven ? 'Review Topic' : 'Open in Roadmap'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Required Practical Projects & High School Electives */}
        <div className="space-y-6">
          {/* Real-World Evidence Projects */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  Portfolio Evidence Projects
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {projectNodes.length} Required
              </span>
            </div>

            <div className="space-y-3">
              {projectNodes.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                      Cap Stone Project
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ~35h Effort
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">
                    {proj.label}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Proof artifact showcasing end-to-end implementation for university admissions & hiring portfolios.
                  </p>
                  <button
                    onClick={() => onNavigateToRoadmapTopic(proj.id)}
                    className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 pt-1"
                  >
                    <span>View Project Prerequisites in Roadmap</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Bridge & Next Best Step Action Box */}
          {dagData?.next_best_skill && (
            <div className="p-5 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 space-y-3">
              <div className="flex items-center space-x-2 text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-200">
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>Next Highest-Leverage Skill</span>
              </div>
              <h3 className="text-base font-extrabold text-white leading-snug">
                {dagData.next_best_skill.label}
              </h3>
              <p className="text-xs text-indigo-100 leading-relaxed">
                The Constrained Topological A* optimizer identifies this as the critical unblocking step for your career path.
              </p>
              <button
                onClick={() => onNavigateToRoadmapTopic(dagData.next_best_skill!.id)}
                className="w-full py-2.5 rounded-xl bg-white text-indigo-700 font-extrabold text-xs hover:bg-indigo-50 transition-colors shadow-2xs flex items-center justify-center space-x-1.5"
              >
                <span>Launch Interactive Learning Module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
