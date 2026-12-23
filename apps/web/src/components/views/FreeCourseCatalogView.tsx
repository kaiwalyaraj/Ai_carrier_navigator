import React, { useState, useEffect } from 'react';
import { fetchCourses, searchCourses } from '@/lib/api';
import { OERResource } from '@/types';
import {
  BookOpen,
  Clock,
  ExternalLink,
  Search,
  ShieldCheck,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';

export const FreeCourseCatalogView: React.FC = () => {
  const [search, setSearch] = useState<string>('');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [courses, setCourses] = useState<OERResource[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const domains = ['All', 'Khan Academy', 'MIT OCW', 'NPTEL', 'Harvard CS50', 'freeCodeCamp', 'OpenStax'];

  // Initial load: fetch all courses from API
  useEffect(() => {
    const loadInitialCourses = async () => {
      setLoading(true);
      try {
        const data = await fetchCourses();
        if (data && data.length > 0) {
          setCourses(data);
        }
      } catch (err) {
        console.error('Error fetching courses:', err);
      } finally {
        setLoading(false);
      }
    };
    loadInitialCourses();
  }, []);

  // Search with debounce / API query
  useEffect(() => {
    if (!search.trim()) {
      fetchCourses(selectedDomain !== 'All' ? selectedDomain : undefined).then((res) => {
        if (res && res.length > 0) setCourses(res);
      });
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const providerFilter = selectedDomain !== 'All' ? selectedDomain : undefined;
        const results = await searchCourses(search.trim(), providerFilter);
        setCourses(results);
      } catch (err) {
        console.error('Error running semantic course search:', err);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [search, selectedDomain]);

  const filtered = courses.filter((item) => {
    if (selectedDomain === 'All') return true;
    return item.provider.toLowerCase().includes(selectedDomain.toLowerCase().replace(' ', '_'));
  });

  return (
    <div className="w-full space-y-6 text-left">
      {/* Catalog Header Banner (Extej Style) */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                100% Free OER Guarantee
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                Zero Paywalls
              </span>
            </div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight mt-0.5">
              Verified World-Class Open Educational Resources
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Direct deep links to verified modules from Khan Academy, Harvard CS50, MIT OpenCourseWare, and NPTEL/SWAYAM.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courseware or provider..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
          {domains.map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedDomain === dom
                  ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                  : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {item.provider}
                </span>

                <div className="flex items-center space-x-1 text-slate-400 text-xs font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.duration_hours ? `${item.duration_hours}h` : 'Self-paced'}</span>
                </div>
              </div>

              <h3 className="text-sm font-extrabold text-slate-900 tracking-tight leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                {item.description || 'Comprehensive open-access courseware with syllabus and exercises.'}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                {item.difficulty_level || 'All Levels'}
              </span>

              <a
                href={item.deep_link_url}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs flex items-center space-x-1.5 transition-colors shadow-2xs"
              >
                <span>Free Access</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
