'use client';

import React from 'react';
import { CareerRole } from '@/types';
import {
  Compass,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Sparkles,
  Layers,
  RotateCcw,
} from 'lucide-react';

interface LearnerDashboardViewProps {
  activeCareer: CareerRole;
  completionPct: number;
  totalTopicsCount: number;
  completedTopicsCount: number;
  onOpenFlowchart: () => void;
  onExploreRoadmaps: () => void;
  enrolledCareers: CareerRole[];
  onSelectCareer: (careerId: string) => void;
  provenSkillIds?: string[];
}

export const LearnerDashboardView: React.FC<LearnerDashboardViewProps> = ({
  activeCareer,
  completionPct,
  totalTopicsCount = 11,
  completedTopicsCount = 5,
  onOpenFlowchart,
  onExploreRoadmaps,
  enrolledCareers = [],
  onSelectCareer,
  provenSkillIds = [],
}) => {
  const roadmapsList = enrolledCareers.length > 0 ? enrolledCareers : [activeCareer];

  return (
    <div className="w-full space-y-6 text-left select-none">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                Personal Progress Dashboard
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                Synchronized
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight mt-1">
              Your Learning Journey
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Track your active roadmap progress, completed topics, and resume right where you left off.
            </p>
          </div>

          <button
            onClick={onExploreRoadmaps}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-2 transition-colors shadow-2xs"
          >
            <Compass className="w-4 h-4" />
            <span>Browse All Roadmaps</span>
          </button>
        </div>
      </div>

      {/* Active Roadmaps Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Active Enrolled Roadmaps ({roadmapsList.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roadmapsList.map((item) => {
            const isActive = item.id === activeCareer.id;
            const reqSkills = item.key_competency_ids || [];
            const itemTotal = isActive ? totalTopicsCount : Math.max(1, reqSkills.length);
            const itemDone = isActive
              ? completedTopicsCount
              : reqSkills.filter((id) => provenSkillIds.includes(id)).length;
            const itemPct = isActive
              ? Math.round(completionPct)
              : Math.round((itemDone / itemTotal) * 100);

            return (
              <div
                key={item.id}
                className={`bg-white border rounded-2xl p-5 shadow-2xs transition-all flex flex-col justify-between ${
                  isActive ? 'border-indigo-500/80 ring-2 ring-indigo-50' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {item.domain_category}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {itemDone} / {itemTotal} Topics
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.day_in_the_life_desc}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">{itemPct}% Completed</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {itemPct >= 100 ? 'Mastered' : 'In Progress'}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${itemPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono">
                    Last active: Today
                  </span>

                  <button
                    onClick={() => {
                      if (!isActive) onSelectCareer(item.id);
                      onOpenFlowchart();
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center space-x-1.5 transition-colors shadow-2xs"
                  >
                    <span>Resume Learning</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
