'use client';

import React, { useState } from 'react';
import { CareerRole } from '@/types';
import {
  Compass,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Layers,
  Search,
  CheckCircle2,
  AlertTriangle,
  Scale,
  X,
  GraduationCap,
  Plus,
  GitBranch,
  BookOpen,
} from 'lucide-react';
import { formatSalaryINR, formatINR, SALARY_METADATA } from '@/lib/salary';
import { isCareerEligible, getCareerMissingSubjects, STREAM_CONFIGS } from '@/lib/eligibility';

interface BentoMatrixViewProps {
  careers: CareerRole[];
  activeCareerId: string;
  onSelectCareer: (careerId: string) => void;
  onSelectStream?: (stream: string) => void;
  onOpenSkillGap?: (careerId: string) => void;
  onOpenRoadmap?: (careerId: string) => void;
  searchQuery: string;
  activeSubjects?: string[];
  activeStream?: string;
}

const DOMAINS = [
  'All Domains',
  'Software & Web Systems',
  'Artificial Intelligence & Data',
  'Robotics & Automation',
  'Biotechnology & Healthcare',
  'CleanTech & Renewable Energy',
  'Quantitative Finance & Fintech',
  'Design & Human-Computer Interaction',
  'Cybersecurity & Privacy',
  'Aerospace & SpaceTech',
];

export const BentoMatrixView: React.FC<BentoMatrixViewProps> = ({
  careers,
  activeCareerId,
  onSelectCareer,
  onSelectStream,
  onOpenSkillGap,
  onOpenRoadmap,
  searchQuery,
  activeSubjects = ['Mathematics', 'Physics', 'Computer Science', 'English'],
  activeStream = 'Science-PCM',
}) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All Domains');
  const [filterEligibilityOnly, setFilterEligibilityOnly] = useState<boolean>(false);
  const [comparedCareerIds, setComparedCareerIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'matrix' | 'clusters'>('matrix');

  // Compute eligibility statistics across all careers
  const eligibleCareersList = careers.filter((c) => isCareerEligible(c, activeSubjects));
  const eligibleCount = eligibleCareersList.length;

  const filteredCareers = careers.filter((c) => {
    const matchesDomain =
      selectedDomain === 'All Domains' || c.domain_category === selectedDomain;
    const matchesSearch =
      !searchQuery ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.domain_category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.day_in_the_life_desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEligibility = !filterEligibilityOnly || isCareerEligible(c, activeSubjects);
    return matchesDomain && matchesSearch && matchesEligibility;
  });

  const toggleCompare = (careerId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (comparedCareerIds.includes(careerId)) {
      setComparedCareerIds(comparedCareerIds.filter((id) => id !== careerId));
    } else {
      if (comparedCareerIds.length >= 3) {
        alert('You can compare a maximum of 3 careers simultaneously.');
        return;
      }
      setComparedCareerIds([...comparedCareerIds, careerId]);
    }
  };

  const comparedCareers = careers.filter((c) => comparedCareerIds.includes(c.id));
  const activeCareer = careers.find((c) => c.id === activeCareerId);
  const isActiveCareerEligible = activeCareer ? isCareerEligible(activeCareer, activeSubjects) : true;
  const activeCareerMissing = activeCareer ? getCareerMissingSubjects(activeCareer, activeSubjects) : [];

  // Group careers by domain for cluster tree view
  const careersByDomain: Record<string, CareerRole[]> = {};
  filteredCareers.forEach((c) => {
    if (!careersByDomain[c.domain_category]) {
      careersByDomain[c.domain_category] = [];
    }
    careersByDomain[c.domain_category].push(c);
  });

  return (
    <div className="w-full space-y-6 text-left select-none">
      {/* Active Incompatibility Notice if current career violates stream requirements */}
      {activeCareer && !isActiveCareerEligible && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/90 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-900">
                Active Career Requires Additional Electives: {activeCareer.title}
              </div>
              <div className="text-xs text-amber-700 mt-0.5">
                Your selected academic stream (<strong>{activeStream}</strong>) does not include required electives: <strong>{activeCareerMissing.join(', ')}</strong>.
              </div>
            </div>
          </div>
          {eligibleCareersList.length > 0 && (
            <button
              onClick={() => onSelectCareer(eligibleCareersList[0].id)}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 transition-colors shadow-2xs"
            >
              Switch to Eligible: {eligibleCareersList[0].title.slice(0, 22)}...
            </button>
          )}
        </div>
      )}

      {/* Header & Controls Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Interactive Career Directory & Trees
              </span>
              <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {eligibleCount} of {careers.length} Careers 100% Eligible
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              45 Modern Career Trajectories & Domain Clusters
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Explore trajectories, verify real-time eligibility with your high school subjects, and view localized compensation in Indian Rupees (₹).
            </p>
          </div>

          <div className="flex items-center space-x-2.5 self-end sm:self-center">
            {/* View Mode Toggle */}
            <div className="flex items-center p-1 bg-slate-100 rounded-xl text-xs font-bold">
              <button
                onClick={() => setViewMode('matrix')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
                  viewMode === 'matrix' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('clusters')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
                  viewMode === 'clusters' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Domain Trees</span>
              </button>
            </div>

            {/* Compare Drawer Trigger */}
            {comparedCareerIds.length > 0 && (
              <button
                onClick={() => setIsCompareModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center space-x-1.5"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare ({comparedCareerIds.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Academic Stream Switcher Bar */}
        <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200/60">
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase font-mono">Academic Stream:</span>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(STREAM_CONFIGS).map((streamKey) => {
                const conf = STREAM_CONFIGS[streamKey];
                const isSelected = activeStream === streamKey;
                return (
                  <button
                    key={streamKey}
                    onClick={() => onSelectStream && onSelectStream(streamKey)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                    title={conf.description}
                  >
                    <span>{conf.category}: {conf.id.replace('Science-', '').replace('Commerce-', '').replace('Humanities-', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] text-slate-500 font-mono">
            Active Electives: <strong className="text-slate-700 font-semibold">{activeSubjects.join(', ')}</strong>
          </div>
        </div>

        {/* Filter Toolbar: Domain Pills & Eligibility Filter */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {DOMAINS.map((domain) => {
              const isSelected = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                      : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filterEligibilityOnly}
              onChange={(e) => setFilterEligibilityOnly(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500"
            />
            <span>Show Only Eligible Careers</span>
          </label>
        </div>
      </div>

      {/* Grid Matrix View */}
      {viewMode === 'matrix' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCareers.map((c) => {
            const isActive = c.id === activeCareerId;
            const eligible = isCareerEligible(c, activeSubjects);
            const missing = getCareerMissingSubjects(c, activeSubjects);
            const isComparing = comparedCareerIds.includes(c.id);

            return (
              <div
                key={c.id}
                onClick={() => onSelectCareer(c.id)}
                className={`p-5 rounded-2xl border transition-all text-left flex flex-col justify-between cursor-pointer group ${
                  isActive
                    ? 'bg-indigo-50/50 border-2 border-indigo-600 shadow-sm'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div>
                  {/* Card Top: Category and Compare Action */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate max-w-[190px]">
                      {c.domain_category}
                    </span>

                    <button
                      onClick={(e) => toggleCompare(c.id, e)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md border transition-colors flex items-center space-x-1 ${
                        isComparing
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      }`}
                      title="Compare this career side-by-side"
                    >
                      <Scale className="w-3 h-3" />
                      <span>{isComparing ? 'Comparing' : 'Compare'}</span>
                    </button>
                  </div>

                  <h3 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {c.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {c.day_in_the_life_desc}
                  </p>

                  {/* Eligibility Status Pill */}
                  <div className="mt-3">
                    {eligible ? (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>100% Eligible (Active Stream Electives)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md truncate max-w-full">
                        <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                        <span className="truncate">Requires: {missing.join(', ')}</span>
                      </span>
                    )}
                  </div>

                  {/* Metrics Row: Localized Indian Rupee (₹) Display */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-[11px]">
                    <div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase">Entry Salary</div>
                      <div className="font-bold text-slate-900 font-mono mt-0.5">
                        {formatSalaryINR(c.salary_entry_usd, { compact: true })}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase">10-Yr Growth</div>
                      <div className="font-bold text-emerald-600 font-mono mt-0.5">
                        +{c.projected_10yr_growth_pct}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase">AI Shield</div>
                      <div className="font-bold text-indigo-600 font-mono mt-0.5">
                        {c.ai_resilience_score}/10
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center space-x-1">
                    <span>{isActive ? 'Active Career Selected' : 'Select Career'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>

                  {onOpenSkillGap && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenSkillGap(c.id);
                      }}
                      className="text-[10px] font-bold text-slate-500 hover:text-indigo-600 underline"
                    >
                      Skill-Gap Audit
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cluster Tree View */}
      {viewMode === 'clusters' && (
        <div className="space-y-6">
          {Object.entries(careersByDomain).map(([domain, domainCareers]) => (
            <div
              key={domain}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                  <h3 className="text-sm font-extrabold text-slate-900">{domain}</h3>
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {domainCareers.length} Careers
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {domainCareers.map((c) => {
                  const eligible = isCareerEligible(c, activeSubjects);
                  const isActive = c.id === activeCareerId;

                  return (
                    <div
                      key={c.id}
                      onClick={() => onSelectCareer(c.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50/70 border-indigo-600 font-bold'
                          : 'bg-slate-50/60 border-slate-200 hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">
                          {c.title}
                        </h4>
                        {eligible ? (
                          <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                            Eligible
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                            Prereq Gap
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-3 text-[10px] text-slate-500 font-mono mt-2">
                        <span>{formatSalaryINR(c.salary_entry_usd, { compact: true })}</span>
                        <span>•</span>
                        <span>+{c.projected_10yr_growth_pct}% 10yr</span>
                        <span>•</span>
                        <span>AI Shield: {c.ai_resilience_score}/10</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Side-by-Side Career Comparison Modal */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Scale className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-black text-slate-900">
                  Side-by-Side Career Evaluation & Comparison
                </h3>
              </div>
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comparison Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(3, Math.max(1, comparedCareers.length))} gap-4`}>
              {comparedCareers.map((c) => {
                const eligible = isCareerEligible(c, activeSubjects);
                const missing = getCareerMissingSubjects(c, activeSubjects);

                return (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {c.domain_category}
                      </span>
                      <h4 className="text-base font-black text-slate-900 mt-1">{c.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-3 leading-relaxed">
                        {c.day_in_the_life_desc}
                      </p>
                    </div>

                    {/* Eligibility */}
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Subject Eligibility</div>
                      <div className="mt-1">
                        {eligible ? (
                          <span className="text-xs font-bold text-emerald-700 flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>100% Eligible</span>
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-amber-800 flex items-center space-x-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Requires: {missing.join(', ')}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Salary & Economic Metrics in Indian Rupee (₹) */}
                    <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Entry Salary (INR):</span>
                        <span className="font-bold font-mono text-slate-900">{formatSalaryINR(c.salary_entry_usd)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Senior Salary (INR):</span>
                        <span className="font-bold font-mono text-slate-900">{formatSalaryINR(c.salary_senior_usd)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">10-Yr Growth:</span>
                        <span className="font-bold font-mono text-emerald-600">+{c.projected_10yr_growth_pct}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">AI Automation Shield:</span>
                        <span className="font-bold font-mono text-indigo-600">{c.ai_resilience_score}/10</span>
                      </div>
                      <div className="text-[9px] text-slate-400 font-mono pt-1 border-t border-slate-100">
                        * {SALARY_METADATA.exchangeRate}
                      </div>
                    </div>

                    {/* Degree Options */}
                    <div className="text-xs">
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Recommended Degrees</div>
                      <ul className="space-y-0.5 text-slate-600 text-[11px]">
                        {c.degree_options?.slice(0, 2).map((deg, i) => (
                          <li key={i}>• {deg}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Action */}
                    <button
                      onClick={() => {
                        onSelectCareer(c.id);
                        setIsCompareModalOpen(false);
                      }}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <span>Select This Career</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
