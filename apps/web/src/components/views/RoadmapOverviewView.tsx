'use client';

import React from 'react';
import { CareerRole, FlowchartCategory } from '@/types';
import {
  Compass,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Layers,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface RoadmapOverviewViewProps {
  career: CareerRole;
  categories: FlowchartCategory[];
  completionPct: number;
  onStartRoadmap: () => void;
  onExploreAll: () => void;
}

export const RoadmapOverviewView: React.FC<RoadmapOverviewViewProps> = ({
  career,
  categories,
  completionPct,
  onStartRoadmap,
  onExploreAll,
}) => {
  const totalTopics = categories.reduce((sum, c) => sum + c.nodes.length, 0);
  const completedTopics = categories.reduce(
    (sum, c) => sum + c.nodes.filter((n) => n.status === 'proven').length,
    0
  );

  return (
    <div className="w-full space-y-6 text-left select-none max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
            {career.domain_category}
          </span>
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
            Version 1.0 • Community Standard
          </span>
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
            100% Free Resources
          </span>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {career.title} Roadmap
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {career.day_in_the_life_desc}
          </p>
        </div>

        {/* Roadmap Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold text-slate-400 uppercase font-mono">Difficulty</div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">Beginner to Advanced</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold text-slate-400 uppercase font-mono">Estimated Duration</div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">4 to 6 Months</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold text-slate-400 uppercase font-mono">Total Topics</div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">{totalTopics} Milestones</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold text-slate-400 uppercase font-mono">Your Progress</div>
            <div className="text-xs font-bold text-emerald-600 mt-0.5">
              {completedTopics} Done ({Math.round(completionPct)}%)
            </div>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
          <button
            onClick={onStartRoadmap}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center space-x-2 transition-all shadow-md shadow-indigo-600/20"
          >
            <span>{completionPct > 0 ? 'Continue Interactive Flowchart' : 'Start Roadmap Flowchart'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreAll}
            className="px-5 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            Explore Other Roadmaps
          </button>
        </div>
      </div>

      {/* Syllabus / Stages Overview */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-4">
        <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
          Roadmap Curriculum Breakdown ({categories.length} Stages)
        </h2>

        <div className="space-y-4">
          {categories.map((cat, idx) => (
            <div key={cat.category_id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                </div>
                <span className="text-[10px] font-mono text-slate-500 font-medium">
                  {cat.nodes.length} Topics
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {cat.nodes.map((node) => (
                  <span
                    key={node.id}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700"
                  >
                    {node.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
