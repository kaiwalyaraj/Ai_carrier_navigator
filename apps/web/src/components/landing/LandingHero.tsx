'use client';

import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  BrainCircuit,
  GraduationCap,
  Layers,
  Zap,
  Users,
  Shield,
  Plus,
  X,
  Tag,
  Target,
} from 'lucide-react';
import { CareerRole } from '@/types';

interface LandingHeroProps {
  onSelectPersona: (personaData: {
    studentType: 'curiosity' | 'goal' | 'stream' | 'counselor' | 'parent';
    grade: number;
    stream?: string;
    careerId: string;
    studentName: string;
    interests?: string[];
    freeFormNotes?: string;
  }) => void;
  careers: CareerRole[];
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onSelectPersona,
  careers,
}) => {
  const [selectedPersona, setSelectedPersona] = useState<
    'curiosity' | 'goal' | 'stream' | 'counselor' | 'parent'
  >('goal');

  // Interactive Form State
  const [studentName, setStudentName] = useState<string>('');
  const [grade, setGrade] = useState<number>(10);
  const [stream, setStream] = useState<string>('Science-PCM');
  const [selectedCareerId, setSelectedCareerId] = useState<string>('');

  // Interests State
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [customInterestInput, setCustomInterestInput] = useState<string>('');
  const [freeFormNotes, setFreeFormNotes] = useState<string>('');

  const interestOptions = [
    'Robotics & Drones',
    'Coding & Web Apps',
    'AI & Neural Networks',
    'Space & Astrophysics',
    '3D Game Design & WebGL',
    'Biotech & CRISPR',
    'Fintech & Algorithmic Trading',
    'CleanTech & Solar Energy',
    'Cybersecurity & Cryptography',
    'Aerospace & Rocket Propulsion',
    'Autonomous Vehicles & Sensors',
    'Quantum Computing',
    'XR Spatial Computing & AR',
    'Climate Tech & Carbon Solutions',
    'AI Safety & Tech Policy',
    'Neurotech & Brain Interfaces',
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleAddCustomInterest = () => {
    const trimmed = customInterestInput.trim();
    if (trimmed && !selectedInterests.includes(trimmed)) {
      setSelectedInterests((prev) => [...prev, trimmed]);
      setCustomInterestInput('');
    }
  };

  const removeInterest = (itemToRemove: string) => {
    setSelectedInterests((prev) => prev.filter((item) => item !== itemToRemove));
  };

  // Helper to intelligently infer career if user didn't pick from dropdown
  const inferCareerFromInterests = (): string => {
    const combinedText = (selectedInterests.join(' ') + ' ' + freeFormNotes + ' ' + customInterestInput).toLowerCase();

    if (!combinedText.trim()) {
      if (selectedPersona === 'stream') {
        if (stream === 'Science-PCB') return 'role-computational-biologist';
        if (stream === 'Commerce-with-Math') return 'role-quant-fintech';
        if (stream === 'Humanities-with-Design') return 'role-ui-engineer';
        return 'role-astrophysicist';
      }
      if (selectedPersona === 'curiosity') {
        return 'role-robotics-ai';
      }
      return 'role-ai-engineer';
    }

    if (combinedText.includes('astrophysic') || combinedText.includes('astro') || combinedText.includes('telescope') || combinedText.includes('cosmolog') || combinedText.includes('black hole') || combinedText.includes('star') || combinedText.includes('universe')) {
      return 'role-astrophysicist';
    }
    if (combinedText.includes('space') || combinedText.includes('rocket') || combinedText.includes('propulsion') || combinedText.includes('satellite') || combinedText.includes('avionics')) {
      return 'role-space-propulsion';
    }
    if (combinedText.includes('ai safety') || combinedText.includes('alignment') || combinedText.includes('ethics') || combinedText.includes('interpretability')) {
      return 'role-ai-safety';
    }
    if (combinedText.includes('computer vision') || combinedText.includes('spatial ai') || combinedText.includes('nerf') || combinedText.includes('image recognition')) {
      return 'role-computer-vision';
    }
    if (combinedText.includes('mlops') || combinedText.includes('pipeline') || combinedText.includes('serving') || combinedText.includes('model deployment')) {
      return 'role-mlops-engineer';
    }
    if (combinedText.includes('self driving') || combinedText.includes('autonomous vehicle') || combinedText.includes('car') || combinedText.includes('lidar')) {
      return 'role-autonomous-vehicles';
    }
    if (combinedText.includes('robot') || combinedText.includes('drone') || combinedText.includes('hardware') || combinedText.includes('rover') || combinedText.includes('mechatronics')) {
      return 'role-robotics-ai';
    }
    if (combinedText.includes('ai') || combinedText.includes('neural') || combinedText.includes('machine learning') || combinedText.includes('deep learning') || combinedText.includes('llm') || combinedText.includes('transformer')) {
      return 'role-ai-engineer';
    }
    if (combinedText.includes('synthetic bio') || combinedText.includes('metabolic') || combinedText.includes('microbial')) {
      return 'role-synthetic-biology';
    }
    if (combinedText.includes('digital health') || combinedText.includes('telemedicine') || combinedText.includes('clinical') || combinedText.includes('wearable')) {
      return 'role-digital-health';
    }
    if (combinedText.includes('bio') || combinedText.includes('crispr') || combinedText.includes('genom') || combinedText.includes('gene') || combinedText.includes('dna') || combinedText.includes('medical') || combinedText.includes('pharma')) {
      return 'role-computational-biologist';
    }
    if (combinedText.includes('quantum') || combinedText.includes('qubit') || combinedText.includes('qiskit')) {
      return 'role-quantum-computing';
    }
    if (combinedText.includes('spatial') || combinedText.includes('vision pro') || combinedText.includes('quest') || combinedText.includes('xr') || combinedText.includes('virtual reality') || combinedText.includes('augmented reality')) {
      return 'role-xr-spatial';
    }
    if (combinedText.includes('creative code') || combinedText.includes('interactive art') || combinedText.includes('generative art')) {
      return 'role-creative-technologist';
    }
    if (combinedText.includes('design') || combinedText.includes('ui') || combinedText.includes('ux') || combinedText.includes('3d') || combinedText.includes('game') || combinedText.includes('webgl') || combinedText.includes('shader') || combinedText.includes('threejs')) {
      return 'role-ui-engineer';
    }
    if (combinedText.includes('risk') || combinedText.includes('econometric') || combinedText.includes('var')) {
      return 'role-financial-risk';
    }
    if (combinedText.includes('finance') || combinedText.includes('quant') || combinedText.includes('trading') || combinedText.includes('fintech') || combinedText.includes('stock') || combinedText.includes('crypto')) {
      return 'role-quant-fintech';
    }
    if (combinedText.includes('smart grid') || combinedText.includes('power system') || combinedText.includes('microgrid')) {
      return 'role-smart-grid';
    }
    if (combinedText.includes('climate') || combinedText.includes('carbon') || combinedText.includes('sequestration')) {
      return 'role-climate-tech';
    }
    if (combinedText.includes('solar') || combinedText.includes('battery') || combinedText.includes('clean') || combinedText.includes('energy') || combinedText.includes('ev')) {
      return 'role-ev-systems';
    }
    if (combinedText.includes('policy') || combinedText.includes('governance') || combinedText.includes('regulation') || combinedText.includes('law') || combinedText.includes('legal')) {
      return 'role-ai-policy-governance';
    }
    if (combinedText.includes('security') || combinedText.includes('cyber') || combinedText.includes('hack') || combinedText.includes('crypto') || combinedText.includes('auth')) {
      return 'role-cybersecurity';
    }
    if (combinedText.includes('mobile') || combinedText.includes('ios') || combinedText.includes('android') || combinedText.includes('flutter')) {
      return 'role-mobile-architect';
    }
    if (combinedText.includes('sre') || combinedText.includes('reliability') || combinedText.includes('distributed') || combinedText.includes('kubernetes')) {
      return 'role-sre-distributed';
    }

    if (stream === 'Science-PCB') return 'role-computational-biologist';
    if (stream === 'Commerce-with-Math') return 'role-quant-fintech';
    if (stream === 'Humanities-with-Design') return 'role-ui-engineer';
    return 'role-ai-engineer';
  };

  const handleLaunch = () => {
    let finalCareerId = selectedCareerId;

    if (!finalCareerId) {
      if (selectedPersona === 'stream') {
        if (stream === 'Science-PCB') finalCareerId = 'role-computational-biologist';
        else if (stream === 'Commerce-with-Math') finalCareerId = 'role-quant-fintech';
        else if (stream === 'Humanities-with-Design') finalCareerId = 'role-ui-engineer';
        else finalCareerId = 'role-astrophysicist';
      } else {
        finalCareerId = inferCareerFromInterests();
      }
    }

    onSelectPersona({
      studentType: selectedPersona,
      grade,
      stream,
      careerId: finalCareerId,
      studentName: studentName.trim() || 'Aarav Sharma',
      interests: selectedInterests,
      freeFormNotes: freeFormNotes.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-white font-sans antialiased">
      {/* Top Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-600/20 text-white">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                PathCraft
              </span>
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Career Trajectory GPS
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs font-semibold">
          <span className="hidden sm:flex items-center space-x-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Free OER Guaranteed</span>
          </span>
          <button
            onClick={() => setSelectedPersona('counselor')}
            className="text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Counselor Portal
          </button>
          <button
            onClick={() => setSelectedPersona('parent')}
            className="text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Parent View
          </button>
        </div>
      </header>

      {/* Main Hero Container */}
      <main className="w-full max-w-5xl mx-auto px-6 py-10 flex-1 flex flex-col items-center text-center">
        {/* Subtle Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-indigo-700 mb-5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Deterministic Trajectory Engine for CBSE, ICSE, IB & Cambridge</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 max-w-3xl leading-[1.15]">
          Never get locked into the wrong stream again.{' '}
          <span className="text-indigo-600 underline decoration-indigo-200 decoration-wavy">
            Your Career GPS.
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          Map your curiosities and school subjects to 45 multi-branch career trees, deterministic DAG learning paths, and 200+ hours of verified free courses from Khan Academy & NPTEL.
        </p>

        {/* Persona Selector Container (Extej / Modular Executive Style) */}
        <div className="w-full mt-8 p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-lg text-left">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-indigo-600 tracking-wider">
                Step 1 of 2 • Persona Calibration
              </span>
              <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
                Which best describes where you are right now?
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Calibrates pathfinder algorithm
            </span>
          </div>

          {/* 3 Persona Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
            {/* Persona A: Curiosity Discovery */}
            <div
              onClick={() => {
                setSelectedPersona('curiosity');
                setGrade(10);
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                selectedPersona === 'curiosity'
                  ? 'bg-indigo-50/70 border-2 border-indigo-600 shadow-sm'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-indigo-100/80 text-indigo-800 font-bold">
                    Grade 9–10
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Undecided & Curious
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  "I don't know what stream to pick. Let me explore my favorite hobbies and see what modern careers fit."
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-200/60 text-xs text-indigo-600 font-bold flex items-center justify-between">
                <span>Curiosity Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Persona B: Dream Goal First */}
            <div
              onClick={() => setSelectedPersona('goal')}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                selectedPersona === 'goal'
                  ? 'bg-indigo-50/70 border-2 border-indigo-600 shadow-sm'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-indigo-100/80 text-indigo-800 font-bold">
                    Target Goal
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Goal-Driven Explorer
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  "I want to reverse-engineer my trajectory from my dream job, or explore high-paying 45 tech careers."
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-200/60 text-xs text-indigo-600 font-bold flex items-center justify-between">
                <span>Reverse GPS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Persona C: Stream Locked */}
            <div
              onClick={() => {
                setSelectedPersona('stream');
                setGrade(11);
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                selectedPersona === 'stream'
                  ? 'bg-indigo-50/70 border-2 border-indigo-600 shadow-sm'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                    03
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    Grade 11–12
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Stream-Locked / Pivot
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  "I'm already in Science / Commerce / Arts. Show me how to unlock modern tech roles via bridge paths."
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-200/60 text-xs text-emerald-700 font-bold flex items-center justify-between">
                <span>Bridge Pathway</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Step 2: Tailored Calibration & Universal Career Selector */}
          <div className="mt-5 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-indigo-600">
                  Step 2 of 2 • Student Profile & Target Goal
                </span>
                <h4 className="text-xs font-extrabold text-slate-900 mt-0.5">
                  Enter your name and pick your interests:
                </h4>
              </div>

              <input
                type="text"
                placeholder="Enter learner name (e.g. Aarav)..."
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="px-3.5 py-1.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 shadow-2xs font-medium"
              />
            </div>

            {/* Mode A & B: Interest Pills & Tags */}
            {selectedPersona !== 'stream' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    💡 Select or type what sparks your curiosity:
                  </label>
                  <span className="text-xs font-mono text-slate-500">
                    {selectedInterests.length} Selected
                  </span>
                </div>

                {/* Selected Tags */}
                {selectedInterests.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2.5 p-2 rounded-xl bg-white border border-slate-200">
                    {selectedInterests.map((interest) => (
                      <span
                        key={interest}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold"
                      >
                        <Tag className="w-3 h-3 text-indigo-600" />
                        <span>{interest}</span>
                        <button
                          onClick={() => removeInterest(interest)}
                          className="hover:text-indigo-900 ml-1 text-indigo-400 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Input + Predefined Pills */}
                <div className="flex items-center space-x-2 mb-2.5">
                  <input
                    type="text"
                    placeholder="Type custom hobby (e.g. drones, 3D printing, physics simulations)..."
                    value={customInterestInput}
                    onChange={(e) => setCustomInterestInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomInterest();
                      }
                    }}
                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    onClick={handleAddCustomInterest}
                    disabled={!customInterestInput.trim()}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs flex items-center space-x-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {interestOptions.slice(0, 10).map((topic) => {
                    const isSelected = selectedInterests.includes(topic);
                    return (
                      <button
                        key={topic}
                        onClick={() => toggleInterest(topic)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center space-x-1 ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                            : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                        }`}
                      >
                        <span>{topic}</span>
                        {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mode C: Stream Selection */}
            {selectedPersona === 'stream' && (
              <div>
                <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                  What is your currently enrolled high school stream?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    'Science-PCM',
                    'Science-PCB',
                    'Commerce-with-Math',
                    'Humanities-with-Design',
                  ].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStream(st)}
                      className={`p-2.5 rounded-xl text-xs font-semibold transition-all ${
                        stream === st
                          ? 'bg-emerald-600 text-white shadow-2xs font-bold'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Universal Target Career Selector (Always Visible For All Personas) */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                    <Target className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Target Career Goal ({selectedCareerId ? 'Custom Picked' : 'Auto-Match Enabled'}):</span>
                  </label>
                  {selectedCareerId && (
                    <button
                      onClick={() => setSelectedCareerId('')}
                      className="text-xs text-indigo-600 hover:underline font-semibold"
                    >
                      Reset to Auto-match
                    </button>
                  )}
                </div>

                <select
                  value={selectedCareerId}
                  onChange={(e) => setSelectedCareerId(e.target.value)}
                  className="w-full bg-white border border-slate-200 text-xs text-slate-900 rounded-xl p-2.5 focus:outline-none focus:border-indigo-600 transition-colors shadow-2xs font-medium"
                >
                  <option value="">
                    {selectedPersona === 'stream'
                      ? `-- [Auto-match modern career for ${stream}] --`
                      : '-- [Auto-match career based on interests & stream] --'}
                  </option>
                  {careers.map((c) => (
                    <option key={c.id} value={c.id} className="text-slate-900 bg-white">
                      {c.title} ({c.domain_category}) • Entry: ${c.salary_entry_usd.toLocaleString()}/yr • Growth: +{c.projected_10yr_growth_pct}%
                    </option>
                  ))}
                </select>
              </div>

              {/* Free-form notes */}
              <div>
                <textarea
                  rows={2}
                  placeholder="Optional notes: What specific problems or applications do you want to build?"
                  value={freeFormNotes}
                  onChange={(e) => setFreeFormNotes(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 resize-none leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Launch CTA */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Instant sub-25ms CT-A* topological trajectory synthesis</span>
            </div>

            <button
              onClick={handleLaunch}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-600/25 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Launch My Personalized Career GPS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Feature Highlights Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 w-full max-w-5xl mt-10 text-left">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-2">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-slate-900">Constrained Topological A*</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Guarantees 0 circular dependency loops and mathematically sound prerequisites.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-2">
              <BookOpen className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-slate-900">100% Free OER Courseware</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              200+ verified free modules from Khan Academy, NPTEL, MIT OCW, and Harvard CS50.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-slate-900">What-If Switchboard</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Simulate adding/dropping 14 CBSE/ICSE electives in real time to prevent stream lock-in.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-slate-900">Stakeholder De-risking</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              School counselor cockpit and parent ROI dashboard aligned with WEF labor forecasts.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-5 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>PathCraft © 2026 • AI Career & Curriculum Navigator Platform</div>
        <div className="font-mono text-[11px] text-slate-400">
          CBSE • ICSE • IB • Cambridge International
        </div>
      </footer>
    </div>
  );
};
