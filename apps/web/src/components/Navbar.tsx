'use client';

import React from 'react';
import {
  Search,
  Compass,
  Target,
  BookOpen,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Layers,
  GitBranch,
  Home,
} from 'lucide-react';
import { CareerRole } from '@/types';
import { TabType } from './Sidebar';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeGoalTitle?: string;
  studentName?: string;
  careers?: CareerRole[];
  activeCareerId?: string;
  onSelectCareer?: (careerId: string) => void;
  onNavigate?: (tab: TabType) => void;
  activeTab?: string;
  onReturnHome?: () => void;
  onOpenIntake?: () => void;
  onOpenWhatIf?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  activeGoalTitle = 'Full-stack Software Engineer',
  studentName = 'Learner',
  careers = [],
  activeCareerId = 'role-fullstack-dev',
  onSelectCareer,
  onNavigate,
  activeTab = 'careers',
  onReturnHome,
  onOpenIntake,
  onOpenWhatIf,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 flex items-center justify-between text-slate-900 shadow-xs select-none">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onReturnHome}
          className="flex items-center space-x-3 hover:opacity-90 transition-opacity text-left"
          title="Return to Landing Page"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base tracking-tight text-slate-900">
                PathCraft
              </span>
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                Career GPS
              </span>
            </div>
          </div>
        </button>

        {/* Quick Career Switcher Dropdown */}
        {careers.length > 0 && onSelectCareer && (
          <div className="hidden md:flex items-center ml-3 pl-3 border-l border-slate-200">
            <div className="flex items-center space-x-2 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl px-3 py-1.5 transition-colors">
              <Target className="w-3.5 h-3.5 text-indigo-600" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase font-mono font-bold text-slate-400 leading-none">
                  Target Career
                </span>
                <select
                  value={activeCareerId}
                  onChange={(e) => onSelectCareer(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer max-w-[200px] truncate pr-1"
                >
                  {careers.map((c) => (
                    <option key={c.id} value={c.id} className="text-slate-900 bg-white">
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Global Search Bar */}
      <div className="hidden lg:flex items-center flex-1 max-w-sm mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search 45 careers, topics, electives..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-1.5 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
          />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center space-x-1.5">
        {onReturnHome && (
          <button
            onClick={onReturnHome}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Home"
          >
            <Home className="w-4 h-4" />
          </button>
        )}

        {onOpenIntake && (
          <button
            onClick={onOpenIntake}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            title="Run Student Curiosity Assessment"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Assessment</span>
          </button>
        )}

        {onOpenWhatIf && (
          <button
            onClick={onOpenWhatIf}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors"
            title="Simulate Elective Changes"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
            <span>What-If</span>
          </button>
        )}

        <button
          onClick={() => onNavigate && onNavigate('careers')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'careers'
              ? 'bg-slate-900 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Careers
        </button>

        <button
          onClick={() => onNavigate && onNavigate('skillgap')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'skillgap'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Skill Gap
        </button>

        <button
          onClick={() => onNavigate && onNavigate('flowchart')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'flowchart'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Roadmap
        </button>

        <button
          onClick={() => onNavigate && onNavigate('dashboard')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
            activeTab === 'dashboard'
              ? 'bg-emerald-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Dashboard</span>
        </button>

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* Learner Profile Icon */}
        <div className="flex items-center space-x-2 pl-1">
          <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs">
            {studentName ? studentName.charAt(0) : 'L'}
          </div>
        </div>
      </div>
    </header>
  );
};
