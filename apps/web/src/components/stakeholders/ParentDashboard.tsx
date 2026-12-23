'use client';

import React, { useEffect, useState } from 'react';
import { fetchParentDerisking } from '@/lib/api';
import { ParentDeriskingDossier, CareerRole } from '@/types';
import {
  ShieldCheck,
  TrendingUp,
  DollarSign,
  Compass,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { formatSalaryRangeINR, SALARY_METADATA } from '@/lib/salary';

interface ParentDashboardProps {
  career: CareerRole;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({ career }) => {
  const [dossier, setDossier] = useState<ParentDeriskingDossier | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadDossier = async () => {
      try {
        const data = await fetchParentDerisking(career.id);
        setDossier(data);
      } catch (err) {
        console.error('Error fetching parent dossier:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDossier();
  }, [career.id]);

  if (!dossier) return null;

  return (
    <div className="w-full space-y-6 text-left">
      {/* Top Banner (Extej Style) */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Parent De-risking & Career Security Dossier
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
                10-Year Outlook
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Evidence-backed analysis of AI resilience, college degree ROI, and adjacent pivot safety nets.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="text-[10px] text-slate-500 font-mono">AI Resilience</div>
          <div className="text-base font-bold text-emerald-700">
            {career.ai_resilience_score}/10 High Tier
          </div>
        </div>
      </div>

      {/* 3 Bento ROI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: 10-Year Growth & Stability */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>10-Year Market Expansion</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">
            +{career.projected_10yr_growth_pct}%
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Projected employment growth according to the World Economic Forum (WEF) and Bureau of Labor Statistics (BLS).
          </p>
        </div>

        {/* Card 2: Financial ROI */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center space-x-2 text-xs font-bold text-indigo-700 mb-2">
            <span className="font-bold text-base text-indigo-600">₹</span>
            <span>Salary Progression Spectrum (INR)</span>
          </div>
          <div className="text-sm font-bold text-slate-900 font-mono">
            {formatSalaryRangeINR(career.salary_entry_usd, career.salary_senior_usd, { compact: false })}
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            From entry-level graduate to senior system architect. High financial upside (* {SALARY_METADATA.exchangeRate}).
          </p>
        </div>

        {/* Card 3: Free OER Guarantee */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-700 mb-2">
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
            <span>Zero-Cost Skill Upgrading</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">
            200+ Hours
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            All prerequisite learning material is indexed from verified free open-source institutions (Khan Academy, NPTEL, MIT OCW).
          </p>
        </div>
      </div>

      {/* Pivot Radius Safety Net */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center space-x-2">
              <Compass className="w-4 h-4 text-indigo-600" />
              <span>Pivot Radius: 3 Adjacent High-Overlap Careers</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              If the student ever decides to pivot, 70%+ of their learned primitives directly transfer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {dossier.pivot_safety_net.map((pivot, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-1.5">
                  <span>{pivot.domain}</span>
                  <span className="text-emerald-700 font-bold">{pivot.overlap_pct}% Overlap</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{pivot.title}</h4>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Pivot Time: ~{pivot.pivot_time_months} Months</span>
                <span className="text-indigo-700 font-bold">{pivot.ai_resilience_score}/10 Safe</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Parent Action Checklist */}
      <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200/80">
        <h4 className="text-xs font-bold text-indigo-900 mb-2.5 uppercase tracking-wider">
          Recommended Parent Action Plan:
        </h4>
        <ul className="space-y-1.5 text-xs text-slate-700">
          {dossier.parent_action_items.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
