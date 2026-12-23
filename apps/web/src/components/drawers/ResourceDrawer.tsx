'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { DAGNode, OERResource, DAGEdge } from '@/types';
import { fetchSkillResources, updateSkillState } from '@/lib/api';
import {
  X,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Circle,
  FileText,
  Video,
  Layers,
  Sparkles,
  GitBranch,
  ArrowRight,
  Code2,
  Compass,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResourceDrawerProps {
  node: DAGNode | null;
  onClose: () => void;
  onSkillStatusChanged: (skillId: string, newStatus: 'PROVEN' | 'IN_PROGRESS' | 'MISSING') => Promise<void> | void;
  onSelectRelatedNode?: (nodeId: string) => void;
  allNodes?: DAGNode[];
  allEdges?: DAGEdge[];
  roadmapTitle?: string;
}

export const ResourceDrawer: React.FC<ResourceDrawerProps> = ({
  node,
  onClose,
  onSkillStatusChanged,
  onSelectRelatedNode,
  allNodes = [],
  allEdges = [],
  roadmapTitle = 'Active Roadmap',
}) => {
  const [resources, setResources] = useState<OERResource[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [currentStatus, setCurrentStatus] = useState<string>('missing');
  const [activeResourceFilter, setActiveResourceFilter] = useState<'ALL' | 'DOCS' | 'VIDEOS' | 'SANDBOX'>('ALL');

  useEffect(() => {
    if (!node) return;
    setCurrentStatus(node.status || 'missing');
    setSaveError(null);

    const loadResources = async () => {
      setLoading(true);
      try {
        const resList = await fetchSkillResources(node.id);
        setResources(resList);
      } catch (err) {
        console.error('Error fetching resources:', err);
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, [node]);

  // Prerequisite topics (nodes whose target is this node)
  const prerequisites = useMemo(() => {
    if (!node) return [];
    return allEdges
      .filter((e) => e.target === node.id && (e.label === 'PREREQUISITE_FOR' || e.label === 'REQUIRED_FOR_PROJECT'))
      .map((e) => allNodes.find((n) => n.id === e.source))
      .filter((n): n is DAGNode => n !== undefined);
  }, [node, allEdges, allNodes]);

  // Downstream unlocked topics (nodes whose source is this node)
  const downstreamTopics = useMemo(() => {
    if (!node) return [];
    return allEdges
      .filter((e) => e.source === node.id && (e.label === 'PREREQUISITE_FOR' || e.label === 'REQUIRED_FOR_PROJECT'))
      .map((e) => allNodes.find((n) => n.id === e.target))
      .filter((n): n is DAGNode => n !== undefined);
  }, [node, allEdges, allNodes]);

  // Filtered resources
  const filteredResources = useMemo(() => {
    if (activeResourceFilter === 'ALL') return resources;
    if (activeResourceFilter === 'VIDEOS') {
      return resources.filter((r) => r.format_type === 'VIDEO_SERIES');
    }
    if (activeResourceFilter === 'SANDBOX') {
      return resources.filter((r) => r.format_type === 'INTERACTIVE_SANDBOX');
    }
    if (activeResourceFilter === 'DOCS') {
      return resources.filter((r) => r.format_type === 'PROJECT_TUTORIAL' || !r.format_type);
    }
    return resources;
  }, [resources, activeResourceFilter]);

  if (!node) return null;

  const handleStatusUpdate = async (status: 'PROVEN' | 'IN_PROGRESS' | 'MISSING') => {
    setIsSaving(true);
    setSaveError(null);
    try {
      await onSkillStatusChanged(node.id, status);
      setCurrentStatus(status.toLowerCase());
      if (status === 'PROVEN') {
        try {
          confetti({
            particleCount: 35,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#4F46E5', '#10B981', '#06B6D4'],
          });
        } catch (e) {
          // Fallback
        }
      }
    } catch (err: any) {
      console.error('Error updating status:', err);
      setSaveError('Failed to save progress to backend. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'VIDEO_SERIES':
        return <Video className="w-3.5 h-3.5 text-blue-600" />;
      case 'INTERACTIVE_SANDBOX':
        return <Code2 className="w-3.5 h-3.5 text-purple-600" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-indigo-600" />;
    }
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label={`${node.label} details`}
      className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="w-full max-w-lg h-full bg-white border-l border-slate-200 p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl text-left select-none">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {roadmapTitle}
              </span>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {node.category || 'Topic Module'}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              title="Close Drawer"
              aria-label="Close Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Topic Title & Overview */}
          <div className="mt-5">
            <div className="flex items-center space-x-2 text-[10px] font-mono text-indigo-600 font-semibold mb-1">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Curriculum Milestone Topic</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">{node.label}</h2>
            <div className="mt-3 space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>
                {node.metadata?.description ||
                  'Essential core concept required for understanding this branch of the roadmap and unblocking downstream topics.'}
              </p>
            </div>
          </div>

          {/* Save Error Alert */}
          {saveError && (
            <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
              <Circle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          {/* Action Status Switcher */}
          <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Topic Learning Status
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                {isSaving ? 'Saving...' : currentStatus === 'proven' ? 'Mastered' : currentStatus === 'in_progress' ? 'In Progress' : 'To Learn'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                disabled={isSaving}
                onClick={() => handleStatusUpdate('PROVEN')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50 ${
                  currentStatus === 'proven'
                    ? 'bg-emerald-600 text-white shadow-2xs font-bold'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Done</span>
              </button>

              <button
                disabled={isSaving}
                onClick={() => handleStatusUpdate('IN_PROGRESS')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 ${
                  currentStatus === 'in_progress'
                    ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Learning</span>
              </button>

              <button
                disabled={isSaving}
                onClick={() => handleStatusUpdate('MISSING')}
                className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all focus:outline-none focus:ring-2 focus:ring-slate-500 disabled:opacity-50 ${
                  currentStatus === 'missing'
                    ? 'bg-slate-800 text-white shadow-2xs font-bold'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Circle className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Why Learn This Topic Box */}
          <div className="mt-4 p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 text-xs">
            <div className="text-[11px] font-bold text-indigo-900 uppercase font-mono mb-1">
              Why Learn This Topic?
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Mastery of this topic unlocks critical prerequisite downstream technologies and solidifies foundational engineering patterns expected in industry roles.
            </p>
          </div>

          {/* Prerequisites (Learn Before) */}
          {prerequisites.length > 0 && (
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="text-[10px] font-bold text-slate-500 uppercase font-mono mb-2">
                Prerequisites (Learn Before This Topic)
              </div>
              <div className="space-y-1.5">
                {prerequisites.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onSelectRelatedNode?.(p.id)}
                    className="w-full text-left p-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all flex items-center justify-between text-xs group"
                  >
                    <span className="font-semibold text-slate-800 group-hover:text-indigo-600 truncate">{p.label}</span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {p.status === 'proven' ? '✓ Mastered' : 'Pending'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Downstream Topics (Unlocks Next) */}
          {downstreamTopics.length > 0 && (
            <div className="mt-3 p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-100 text-xs">
              <div className="text-[10px] font-bold text-indigo-900 uppercase font-mono mb-2">
                Unlocks Next In Roadmap
              </div>
              <div className="space-y-1.5">
                {downstreamTopics.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onSelectRelatedNode?.(d.id)}
                    className="w-full text-left p-2 rounded-lg bg-white border border-indigo-200/80 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all flex items-center justify-between text-xs group"
                  >
                    <span className="font-semibold text-slate-800 group-hover:text-indigo-600 truncate">{d.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Curated Verified Learning Resources */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
                  Verified Learning Resources ({resources.length})
                </h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
                Free & Open Access
              </span>
            </div>

            {/* Format Filter Tabs */}
            {resources.length > 0 && (
              <div className="flex items-center space-x-1.5 mb-3 overflow-x-auto pb-1">
                {(['ALL', 'DOCS', 'VIDEOS', 'SANDBOX'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveResourceFilter(filter)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                      activeResourceFilter === filter
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {filter === 'ALL' ? 'All Formats' : filter === 'DOCS' ? 'Docs / Tutorials' : filter === 'VIDEOS' ? 'Video Lectures' : 'Interactive Sandbox'}
                  </button>
                ))}
              </div>
            )}

            {loading ? (
              <div className="p-8 text-center text-xs text-slate-400 animate-pulse">
                Loading verified documentation and courseware...
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                Official documentation and tutorials are indexed for this topic.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredResources.map((res) => (
                  <a
                    key={res.id}
                    href={res.deep_link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-indigo-400 hover:bg-white transition-all group focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center space-x-1.5">
                        {getFormatIcon(res.format_type)}
                        <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-white text-indigo-700 border border-slate-200">
                          {res.provider.replace('_', ' ')}
                        </span>
                      </div>
                      {res.duration_hours > 0 && (
                        <span className="text-[10px] text-slate-400 font-mono flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{res.duration_hours}h</span>
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
                      <span>{res.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-all shrink-0 ml-2" />
                    </h4>

                    {res.description && (
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {res.description}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Drawer Footer */}
        <div className="pt-4 border-t border-slate-200 mt-6 flex items-center justify-between text-xs text-slate-500">
          <span className="font-mono text-[11px]">roadmap.sh Verified Resource</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Close
          </button>
        </div>
      </div>
    </aside>
  );
};
