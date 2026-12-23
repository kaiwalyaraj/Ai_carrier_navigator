'use client';

import React, { useState } from 'react';
import { CareerRole } from '@/types';
import { runCuriosityIntake } from '@/lib/api';
import {
  Sparkles,
  Compass,
  Search,
  X,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Layers,
  Plus,
  Tag,
  Target,
  GraduationCap,
  Loader2,
} from 'lucide-react';

interface CuriosityIntakeModalProps {
  onClose: () => void;
  onSelectCareer: (careerId: string) => void;
  allCareers: CareerRole[];
}

export const CuriosityIntakeModal: React.FC<CuriosityIntakeModalProps> = ({
  onClose,
  onSelectCareer,
  allCareers,
}) => {
  const [mode, setMode] = useState<'curiosity' | 'reverse' | 'forward'>('curiosity');
  const [interestText, setInterestText] = useState<string>(
    'I like building robotics hardware, coding Python apps, and playing strategy games.'
  );
  const [customInterestInput, setCustomInterestInput] = useState<string>('');
  const [customTags, setCustomTags] = useState<string[]>([
    'Robotics & Drones',
    'Coding & Web Apps',
  ]);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [selectedStream, setSelectedStream] = useState<string>('Science-PCM');

  // AI Intake State
  const [loadingAI, setLoadingAI] = useState<boolean>(false);
  const [aiTopCareers, setAiTopCareers] = useState<CareerRole[]>([]);
  const [aiRecommendedStreams, setAiRecommendedStreams] = useState<string[]>([]);
  const [aiCompetencies, setAiCompetencies] = useState<string[]>([]);

  const handleAddTag = () => {
    const trimmed = customInterestInput.trim();
    if (trimmed && !customTags.includes(trimmed)) {
      setCustomTags((prev) => [...prev, trimmed]);
      setCustomInterestInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setCustomTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleRunAICalibration = async () => {
    setLoadingAI(true);
    try {
      const combinedText = `${interestText} ${customTags.join(', ')}`;
      const result = await runCuriosityIntake(combinedText, ['Computer Science', 'Mathematics'], []);
      setAiTopCareers(result.top_careers);
      setAiRecommendedStreams(result.recommended_streams);
      setAiCompetencies(result.extracted_competencies);
    } catch (err) {
      console.error('Error running AI intake:', err);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleApply = (roleId: string) => {
    onSelectCareer(roleId);
    onClose();
  };

  const filteredCareers = allCareers.filter(
    (c) =>
      !searchFilter ||
      c.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.domain_category.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const forwardFilteredCareers = allCareers.filter(
    (c) => c.required_streams && c.required_streams.some((s) => s.includes(selectedStream.split('-')[0]))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 p-6 md:p-8 relative shadow-2xl text-left max-h-[90vh] flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-2xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Triple-Entry Career Trajectory Engine
              </h2>
              <p className="text-xs text-slate-500">
                Calibrate your goal, academic stream, and personal curiosities
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
            title="Close Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex space-x-2 my-4 p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
          <button
            onClick={() => setMode('curiosity')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
              mode === 'curiosity'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Mode A: Curiosity Discovery</span>
          </button>
          <button
            onClick={() => setMode('reverse')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
              mode === 'reverse'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-3.5 h-3.5 text-indigo-600" />
            <span>Mode B: Reverse Dream Goal</span>
          </button>
          <button
            onClick={() => setMode('forward')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
              mode === 'forward'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
            <span>Mode C: Stream Expander</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4">
          {/* MODE A: Curiosity-First Discovery */}
          {mode === 'curiosity' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  Describe what excites you in natural language:
                </label>
                <textarea
                  rows={2}
                  value={interestText}
                  onChange={(e) => setInterestText(e.target.value)}
                  placeholder="e.g. I love building robots, working with 3D graphics, or analyzing financial trends..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                />
              </div>

              {/* Tag Cloud */}
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  Active Interest Tags:
                </label>
                <div className="flex flex-wrap gap-1.5 items-center">
                  {customTags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium flex items-center space-x-1"
                    >
                      <span>{t}</span>
                      <button
                        onClick={() => handleRemoveTag(t)}
                        className="hover:text-indigo-900 ml-1 text-slate-400"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <div className="flex items-center space-x-1">
                    <input
                      type="text"
                      placeholder="Add tag..."
                      value={customInterestInput}
                      onChange={(e) => setCustomInterestInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 text-xs text-slate-800 placeholder-slate-400 w-24 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={handleAddTag}
                      className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleRunAICalibration}
                disabled={loadingAI}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-2 shadow-2xs disabled:opacity-50"
              >
                {loadingAI ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing Interests via Deterministic Engine...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-indigo-200" />
                    <span>Match Modern Careers via AI Trajectory Engine</span>
                  </>
                )}
              </button>

              {/* Display AI Results */}
              {aiTopCareers.length > 0 && (
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Engine Trajectory Matches:
                    </h4>
                    {aiRecommendedStreams.length > 0 && (
                      <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Recommended Stream: {aiRecommendedStreams.join(', ')}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {aiTopCareers.map((c) => (
                      <div
                        key={c.id}
                        className="p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-300 transition-all text-left flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                              {c.domain_category}
                            </span>
                            <span className="text-[10px] font-bold text-emerald-600">
                              +{c.projected_10yr_growth_pct}% 10-Yr
                            </span>
                          </div>
                          <h5 className="text-xs font-bold text-slate-900 leading-snug">{c.title}</h5>
                          <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{c.day_in_the_life_desc}</p>
                        </div>

                        <button
                          onClick={() => handleApply(c.id)}
                          className="mt-3 w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                        >
                          <span>Load Roadmap DAG</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE B: Reverse Dream Goal */}
          {mode === 'reverse' && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter 45 modern careers by keyword, domain, or title..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-1">
                {filteredCareers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleApply(c.id)}
                    className="p-3 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 text-left transition-all flex items-center justify-between group"
                  >
                    <div className="pr-2">
                      <div className="text-[10px] font-mono text-slate-500">{c.domain_category}</div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {c.title}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Entry: ${c.salary_entry_usd ? c.salary_entry_usd.toLocaleString() : '85,000'}/yr • Resilience: {c.ai_resilience_score}/10
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MODE C: Stream Expander */}
          {mode === 'forward' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                  Select Your High School Stream:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Science-PCM', 'Science-PCB', 'Commerce-with-Math', 'Humanities-with-Design'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedStream(s)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        selectedStream === s
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Careers Unlocked by {selectedStream}:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                  {forwardFilteredCareers.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleApply(c.id)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 text-left transition-all flex items-center justify-between group"
                    >
                      <div className="pr-2">
                        <div className="text-[10px] font-mono text-slate-500">{c.domain_category}</div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-700">
                          {c.title}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          Growth: +{c.projected_10yr_growth_pct}% • Resilience: {c.ai_resilience_score}/10
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>Deterministic DAG calculation on selection</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
