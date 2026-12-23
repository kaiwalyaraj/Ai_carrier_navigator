'use client';

import React from 'react';
import { Target, CheckCircle2, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { CareerRole, DAGNode } from '@/types';

interface StatCardsProps {
  career: CareerRole;
  readinessPct: number;
  completionPct: number;
  nextBestSkill?: DAGNode;
  onOpenNextSkill: () => void;
  onViewSyllabus?: () => void;
  totalTopicsCount?: number;
  completedTopicsCount?: number;
}

export const StatCards: React.FC<StatCardsProps> = ({
  career,
  completionPct,
  nextBestSkill,
  onOpenNextSkill,
  onViewSyllabus,
  totalTopicsCount = 18,
  completedTopicsCount = 4,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 select-none">
      {/* Card 1: Active Roadmap Anchor */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:border-slate-300 transition-all text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Target className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Active Roadmap
              </span>
            </div>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Community Standard
            </span>
          </div>

          <h3 className="text-base font-extrabold text-slate-900 tracking-tight truncate" title={career.title}>
            {career.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {career.domain_category} • Step-by-Step Curriculum
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Structure:</span>
          <button
            onClick={onViewSyllabus}
            className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center space-x-1 transition-colors"
          >
            <span>Hierarchical Pipeline</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card 2: Roadmap Progress */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:border-slate-300 transition-all text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Roadmap Progress
              </span>
            </div>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {completedTopicsCount} / {totalTopicsCount} Topics
            </span>
          </div>

          <div className="flex items-baseline space-x-2">
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {Math.round(completionPct)}%
            </h3>
            <span className="text-xs text-slate-500 font-medium">Completed</span>
          </div>

          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${Math.min(100, Math.max(5, completionPct))}%` }}
            />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Status:</span>
          <span className="font-semibold text-slate-700">
            {completionPct >= 100 ? 'Fully Mastered' : 'In Progress'}
          </span>
        </div>
      </div>

      {/* Card 3: Next Topic in Sequence */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:border-slate-300 transition-all text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Next Topic in Path
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
              Prerequisite Flow
            </span>
          </div>

          <h3 className="text-sm font-extrabold text-slate-900 tracking-tight line-clamp-1" title={nextBestSkill?.label}>
            {nextBestSkill?.label || 'Core Fundamentals'}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            Unlocks downstream specialized branches in this roadmap.
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onOpenNextSkill}
            className="w-full py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors shadow-2xs"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Learning Topic</span>
          </button>
        </div>
      </div>
    </div>
  );
};
