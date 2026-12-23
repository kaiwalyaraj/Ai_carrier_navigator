'use client';

import React, { useEffect, useState } from 'react';
import { fetchCounselorCohort } from '@/lib/api';
import { CounselorStudent } from '@/types';
import {
  Users,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  School,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react';

export const CounselorCockpit: React.FC = () => {
  const [students, setStudents] = useState<CounselorStudent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadCohort = async () => {
      try {
        const data = await fetchCounselorCohort();
        setStudents(data);
      } catch (err) {
        console.error('Error fetching cohort:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCohort();
  }, []);

  const atRiskStudents = students.filter((s) => s.at_risk);
  const avgReadiness = students.length
    ? Math.round(students.reduce((acc, s) => acc + s.readiness_pct, 0) / students.length)
    : 60;

  return (
    <div className="w-full space-y-6 text-left">
      {/* Top Banner (Extej Style) */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
            <School className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                School Guidance Counselor Cockpit
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                CBSE Grade 10/11 Cohort
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Live tracking of stream selection risks & university admission prerequisite lockouts.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center space-x-3">
          <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-[10px] text-slate-500 font-mono">Cohort Readiness</div>
            <div className="text-base font-bold text-slate-900">{avgReadiness}%</div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-center">
            <div className="text-[10px] text-rose-700 font-mono font-semibold">Prerequisite Alerts</div>
            <div className="text-base font-bold text-rose-700">{atRiskStudents.length} Students</div>
          </div>
        </div>
      </div>

      {/* Cohort Table */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-900">Monitored Student Trajectories</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">
            Updated in real time
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-mono border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-bold">Student Name</th>
                <th className="py-3 px-4 font-bold">Grade & Stream</th>
                <th className="py-3 px-4 font-bold">Target Career Anchor</th>
                <th className="py-3 px-4 font-bold">Readiness Index</th>
                <th className="py-3 px-4 font-bold">Prerequisite Status</th>
                <th className="py-3 px-4 font-bold">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {students.map((st) => (
                <tr key={st.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {st.name}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                    Grade {st.grade} • {st.stream}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {st.target_goal}
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{ width: `${st.readiness_pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-slate-900">
                        {st.readiness_pct}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    {st.at_risk ? (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                        <AlertTriangle className="w-3 h-3 text-rose-600" />
                        <span>Locked Prerequisite</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>On Track</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[10px]">
                    {st.last_active}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
