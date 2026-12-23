'use client';

import React from 'react';
import {
  Compass,
  GitBranch,
  Layers,
  Target,
  Zap,
  BookOpen,
  MessageSquare,
  Users,
  Shield,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal,
  Home,
} from 'lucide-react';

export type TabType =
  | 'careers'
  | 'skillgap'
  | 'flowchart'
  | 'roadmaps'
  | 'overview'
  | 'dashboard'
  | 'courses'
  | 'counselor'
  | 'parent'
  | 'mentor';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  activeRoadmapTitle?: string;
  enrolledCount?: number;
  onOpenIntake?: () => void;
  onOpenWhatIf?: () => void;
  onReturnHome?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  activeRoadmapTitle = 'Full-stack Developer',
  enrolledCount = 1,
  onOpenIntake,
  onOpenWhatIf,
  onReturnHome,
}) => {
  const primaryNavigation = [
    { id: 'careers' as TabType, label: 'Career Trees & Matrix', icon: Layers, tag: '45 Roles' },
    { id: 'skillgap' as TabType, label: 'Skill-Gap Audit', icon: Target, tag: 'Verified' },
    { id: 'flowchart' as TabType, label: 'Interactive Roadmap', icon: GitBranch, tag: 'Visual' },
    { id: 'roadmaps' as TabType, label: 'Roadmap Directory', icon: Compass, tag: 'Browse' },
    { id: 'overview' as TabType, label: 'Curriculum Syllabus', icon: BookOpen, tag: 'Stages' },
    { id: 'dashboard' as TabType, label: 'Learner Dashboard', icon: CheckCircle2, tag: `${enrolledCount} Active` },
    { id: 'courses' as TabType, label: 'Free OER Catalog', icon: BookOpen, tag: 'Free' },
  ];

  const stakeholderViews = [
    { id: 'mentor' as TabType, label: 'AI Mentor Persona', icon: MessageSquare },
    { id: 'counselor' as TabType, label: 'Counselor Cockpit', icon: Users, tag: 'Schools' },
    { id: 'parent' as TabType, label: 'Parent De-risking', icon: Shield, tag: 'ROI' },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 hidden lg:flex flex-col justify-between bg-white border-r border-slate-200 p-3 select-none text-left">
      <div className="space-y-4">
        {/* Quick Launchers / Modals */}
        <div className="space-y-1">
          {onReturnHome && (
            <button
              onClick={onReturnHome}
              className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <Home className="w-4 h-4 text-slate-400" />
              <span>Back to Landing Page</span>
            </button>
          )}

          {onOpenIntake && (
            <button
              onClick={onOpenIntake}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/70 border border-indigo-200/70 transition-colors"
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Student Assessment</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-indigo-100 text-indigo-800 px-1.5 py-0.2 rounded font-bold">
                AI
              </span>
            </button>
          )}

          {onOpenWhatIf && (
            <button
              onClick={onOpenWhatIf}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-amber-800 bg-amber-50/70 hover:bg-amber-100/70 border border-amber-200/70 transition-colors"
            >
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
                <span>What-If Switchboard</span>
              </div>
              <span className="text-[9px] font-mono uppercase bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded font-bold">
                Electives
              </span>
            </button>
          )}
        </div>

        {/* Section 1: Core Navigation Views */}
        <div>
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            PathCraft Navigator
          </div>
          <div className="space-y-1 mt-1">
            {primaryNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200/80 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-indigo-600' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.tag && (
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-indigo-100/80 text-indigo-800 font-semibold'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {item.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Stakeholder Portals */}
        <div className="pt-2 border-t border-slate-100">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Stakeholder Portals
          </div>
          <div className="space-y-1 mt-1">
            {stakeholderViews.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200/80 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-indigo-600' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.tag && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500">
                      {item.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Info Box */}
      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-1">
        <div className="text-[10px] font-bold text-slate-700">Target Role Anchor</div>
        <div className="text-xs font-black text-indigo-700 truncate font-mono">
          {activeRoadmapTitle}
        </div>
        <div className="text-[9px] text-slate-400 font-mono">
          Deterministic DAG • Zero Loops
        </div>
      </div>
    </aside>
  );
};
