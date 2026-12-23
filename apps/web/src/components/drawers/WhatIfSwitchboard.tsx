'use client';

import React, { useState, useEffect } from 'react';
import { runWhatIfSimulation } from '@/lib/api';
import { WhatIfResponse, CareerRole } from '@/types';
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Unlock,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

interface WhatIfSwitchboardProps {
  career: CareerRole;
  onClose: () => void;
  currentActiveSubjects?: string[];
  onApplySubjects?: (subjects: string[]) => void;
  allCareers?: CareerRole[];
  onSelectCareer?: (careerId: string) => void;
}

const AVAILABLE_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'Statistics',
  'Economics',
  'Accountancy',
  'Business Studies',
  'Environmental Science',
  'Legal Studies',
  'Design / Fine Arts',
  'Psychology',
];

export const WhatIfSwitchboard: React.FC<WhatIfSwitchboardProps> = ({
  career,
  onClose,
  currentActiveSubjects,
  onApplySubjects,
  allCareers = [],
  onSelectCareer,
}) => {
  const [activeSubjects, setActiveSubjects] = useState<string[]>(() => {
    if (currentActiveSubjects && currentActiveSubjects.length > 0) {
      return currentActiveSubjects;
    }
    if (career.required_high_school_subjects && career.required_high_school_subjects.length > 0) {
      return career.required_high_school_subjects;
    }
    return ['Mathematics', 'Physics', 'Computer Science', 'English'];
  });

  const [simulation, setSimulation] = useState<WhatIfResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const toggleSubject = (sub: string) => {
    setActiveSubjects((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  useEffect(() => {
    const runSim = async () => {
      setLoading(true);
      try {
        const res = await runWhatIfSimulation(career.id, activeSubjects);
        setSimulation(res);
      } catch (err) {
        console.error('Error running simulation:', err);
      } finally {
        setLoading(false);
      }
    };
    runSim();
  }, [career.id, activeSubjects]);

  const handleApply = () => {
    if (onApplySubjects) {
      onApplySubjects(activeSubjects);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl h-full bg-white border-l border-slate-200 p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl text-left">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
                  What-If Stream Switchboard
                </h2>
                <p className="text-xs text-slate-500">
                  Simulate dropping or adding CBSE/ICSE electives in real time
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Target Role Context Banner */}
          <div className="mt-4 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-indigo-700 font-bold">
                Evaluating Target Goal
              </span>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">{career.title}</div>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-white text-indigo-700 border border-indigo-200 shadow-2xs">
              {career.required_streams?.[0] || 'Science-PCM'}
            </span>
          </div>

          {/* Interactive Subject Pill Toggles */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Your Active High School Electives:
              </span>
              <span className="text-xs font-mono text-slate-500">
                {activeSubjects.length} Active
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_SUBJECTS.map((subj) => {
                const isSelected = activeSubjects.includes(subj);
                return (
                  <button
                    key={subj}
                    onClick={() => toggleSubject(subj)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-2xs border border-indigo-600'
                        : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>{subj}</span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Real-time Simulation Results */}
          {simulation && (
            <div className="mt-6 space-y-4">
              {/* Qualification Box */}
              <div
                className={`p-4 rounded-2xl border transition-all ${
                  simulation.is_qualified
                    ? 'bg-emerald-50/80 border-emerald-200'
                    : 'bg-rose-50/80 border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {simulation.is_qualified ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                    )}
                    <span className="text-sm font-extrabold text-slate-900">
                      {simulation.is_qualified
                        ? '100% Qualified for University Track'
                        : 'Prerequisite Subject Gaps Detected'}
                    </span>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    simulation.is_qualified ? 'bg-emerald-200/60 text-emerald-900' : 'bg-rose-200/60 text-rose-900'
                  }`}>
                    {simulation.qualification_pct}% Ready
                  </span>
                </div>

                {!simulation.is_qualified && simulation.missing_prerequisites.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-rose-200/60 text-xs text-rose-800">
                    <span className="font-semibold">Missing Subject Requirements: </span>
                    <span className="font-mono font-bold text-rose-900">
                      {simulation.missing_prerequisites.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Unlocked & Locked Career Branches */}
              <div className="grid grid-cols-2 gap-3">
                {/* Unlocked */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-700 mb-2">
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Unlocked Paths ({simulation.unlocked_branches.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {simulation.unlocked_branches.slice(0, 4).map((b, i) => {
                      const matchedRole = allCareers.find((c) => c.title.toLowerCase() === b.toLowerCase());
                      return (
                        <div
                          key={i}
                          onClick={() => {
                            if (matchedRole && onSelectCareer) {
                              onSelectCareer(matchedRole.id);
                              onClose();
                            }
                          }}
                          className={`text-[11px] text-slate-700 truncate ${
                            matchedRole && onSelectCareer ? 'hover:text-indigo-600 hover:underline cursor-pointer font-medium' : ''
                          }`}
                          title={matchedRole ? `Switch goal to ${b}` : b}
                        >
                          • {b}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Locked */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-500 mb-2">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Locked Tracks ({simulation.locked_branches.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {simulation.locked_branches.slice(0, 4).map((b, i) => (
                      <div key={i} className="text-[11px] text-slate-400 truncate">
                        • {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Zero-Cost Bridge Recommendation */}
              {simulation.suggested_bridge_steps.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-800 mb-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Recommended Free Bridge Route ({simulation.delta_effort_hours} Hours)</span>
                  </div>
                  <ul className="space-y-1 text-xs text-amber-900">
                    {simulation.suggested_bridge_steps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        → {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-200 mt-6 flex items-center justify-between text-xs">
          <span className="text-slate-500">Zero-risk subject simulation</span>
          <button
            onClick={handleApply}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center space-x-1.5"
          >
            <span>Apply to Roadmap DAG</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
