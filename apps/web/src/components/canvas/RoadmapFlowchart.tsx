'use client';

import React, { useState, useRef, useMemo, useEffect } from 'react';
import { FlowchartCategory, DAGNode, DAGEdge } from '@/types';
import {
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  ChevronDown,
  ChevronRight,
  List,
  GitBranch,
  Move,
  Sparkles,
} from 'lucide-react';

interface RoadmapFlowchartProps {
  categories: FlowchartCategory[];
  nodes?: DAGNode[];
  edges?: DAGEdge[];
  criticalPath: string[];
  onSelectNode: (node: DAGNode) => void;
  selectedNodeId?: string;
  nextBestSkillId?: string;
  roadmapTitle?: string;
}

interface GridPositionedNode {
  node: DAGNode;
  x: number;
  y: number;
  width: number;
  height: number;
  rowIdx: number;
  stageId: string;
  isAlternative: boolean;
  isCritical: boolean;
  isNextBest: boolean;
  isProven: boolean;
  isInProgress: boolean;
}

interface RoutedEdge {
  id: string;
  sourceId: string;
  targetId: string;
  pathD: string;
  strokeColor: string;
  strokeWidth: number;
  strokeDasharray?: string;
  markerId: string;
  relationType: 'required' | 'critical' | 'alternative' | 'proves_role';
}

interface StageBand {
  id: string;
  number: number;
  title: string;
  topY: number;
  height: number;
  color: string;
}

export const RoadmapFlowchart: React.FC<RoadmapFlowchartProps> = ({
  categories = [],
  nodes = [],
  edges = [],
  criticalPath = [],
  onSelectNode,
  selectedNodeId,
  nextBestSkillId,
  roadmapTitle = 'Full-stack Developer',
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'flowchart' | 'outline'>('flowchart');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Responsive switch to outline on small mobile viewports
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined' && window.innerWidth < 640) {
        setViewMode('outline');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Smooth wheel zoom
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.08 : 0.08;
        setZoom((prev) => Math.min(1.8, Math.max(0.4, +(prev + delta).toFixed(2))));
      }
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, [viewMode]);

  // Pan controls
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-node-id]') || target.closest('button') || target.closest('input')) {
      return;
    }
    setIsPanning(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(1.8, +(prev + 0.1).toFixed(2)));
  const handleZoomOut = () => setZoom((prev) => Math.max(0.4, +(prev - 0.1).toFixed(2)));
  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const toggleCategory = (catId: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(() => {});
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  // 1. Gather all unique topic nodes (excluding raw resource lecture links from graph nodes)
  const topicNodes = useMemo(() => {
    const rawList = nodes.length > 0
      ? nodes.filter((n) => ['subject', 'skill', 'project', 'goal'].includes(n.type))
      : categories.flatMap((c) => c.nodes).filter((n) => ['subject', 'skill', 'project', 'goal'].includes(n.type));

    // Filter out non-technical subjects if domain skills exist
    const hasTechnical = rawList.some((n) => n.type === 'skill');
    const filtered = hasTechnical
      ? rawList.filter((n) => n.id !== 'sub-eng' && n.id !== 'sub-bio')
      : rawList;

    const seen = new Set<string>();
    const unique: DAGNode[] = [];
    for (const n of filtered) {
      if (!seen.has(n.id)) {
        seen.add(n.id);
        unique.push(n);
      }
    }
    return unique;
  }, [nodes, categories]);

  // 2. Filter edges to only include dependencies between topic nodes
  const topicEdges = useMemo(() => {
    const topicIdSet = new Set(topicNodes.map((n) => n.id));
    return edges.filter((e) => topicIdSet.has(e.source) && topicIdSet.has(e.target));
  }, [edges, topicNodes]);

  // 3. Deterministic Layered Graph Layout Algorithm
  const { layoutNodes, layoutEdges, stageBands, bounds } = useMemo(() => {
    const NODE_WIDTH = 220;
    const NODE_HEIGHT = 56;
    const CANVAS_WIDTH = 1040;
    const HORIZONTAL_GAP = 32;
    const ROW_GAP = 68;
    const STAGE_PADDING_Y = 24;
    const STAGE_MARGIN_BOTTOM = 44;

    const nodeMap = new Map<string, DAGNode>();
    topicNodes.forEach((n) => nodeMap.set(n.id, n));

    // Determine alternative elective topics (e.g. Design, UI/UX)
    const isAltMap = new Map<string, boolean>();
    topicNodes.forEach((n) => {
      const idLower = n.id.toLowerCase();
      const labelLower = n.label.toLowerCase();
      const isAlt =
        idLower.includes('design') ||
        idLower.includes('ui-ux') ||
        labelLower.includes('figma') ||
        labelLower.includes('design systems');
      isAltMap.set(n.id, isAlt);
    });

    // Partition topics into 4 semantic stages:
    // Stage 1: High School Foundations & Math
    // Stage 2: Core Engineering & Architecture
    // Stage 3: Applied Capstone Projects
    // Stage 4: Target Career Goal
    const stage1Nodes = topicNodes.filter((n) => n.type === 'subject');
    const stage2Nodes = topicNodes.filter((n) => n.type === 'skill');
    const stage3Nodes = topicNodes.filter((n) => n.type === 'project');
    const stage4Nodes = topicNodes.filter((n) => n.type === 'goal');

    // Build internal sub-ranks within Stage 1:
    // Row 0: Subjects with in-degree 0 (Design, CS, Math)
    const stage1EdgeSub = topicEdges.filter(
      (e) => stage1Nodes.some((n) => n.id === e.source) && stage1Nodes.some((n) => n.id === e.target)
    );
    const stage1InDeg = new Map<string, number>();
    stage1Nodes.forEach((n) => stage1InDeg.set(n.id, 0));
    stage1EdgeSub.forEach((e) => stage1InDeg.set(e.target, (stage1InDeg.get(e.target) || 0) + 1));

    const stage1Row0 = stage1Nodes.filter((n) => (stage1InDeg.get(n.id) || 0) === 0);
    const stage1Row1 = stage1Nodes.filter((n) => (stage1InDeg.get(n.id) || 0) > 0);

    // Build internal sub-ranks within Stage 2 using longest-path topological ranking
    const stage2Ids = new Set(stage2Nodes.map((n) => n.id));
    const stage2Edges = topicEdges.filter((e) => stage2Ids.has(e.source) && stage2Ids.has(e.target));

    const stage2Adj = new Map<string, string[]>();
    const stage2Preds = new Map<string, string[]>();
    stage2Nodes.forEach((n) => {
      stage2Adj.set(n.id, []);
      stage2Preds.set(n.id, []);
    });
    stage2Edges.forEach((e) => {
      stage2Adj.get(e.source)?.push(e.target);
      stage2Preds.get(e.target)?.push(e.source);
    });

    const stage2Ranks = new Map<string, number>();
    // Nodes that only depend on Stage 1 have rank 0 in Stage 2
    const s2Queue: string[] = [];
    stage2Nodes.forEach((n) => {
      const internalPreds = stage2Preds.get(n.id) || [];
      if (internalPreds.length === 0) {
        stage2Ranks.set(n.id, 0);
        s2Queue.push(n.id);
      }
    });

    // Topological propagation
    const visited = new Set<string>();
    while (s2Queue.length > 0) {
      const u = s2Queue.shift()!;
      visited.add(u);
      const uRank = stage2Ranks.get(u) || 0;
      const neighbors = stage2Adj.get(u) || [];

      for (const v of neighbors) {
        const vPreds = stage2Preds.get(v) || [];
        const maxPRank = Math.max(...vPreds.map((p) => stage2Ranks.get(p) ?? 0));
        stage2Ranks.set(v, maxPRank + 1);
        if (!visited.has(v) && !s2Queue.includes(v)) {
          s2Queue.push(v);
        }
      }
    }

    stage2Nodes.forEach((n) => {
      if (!stage2Ranks.has(n.id)) stage2Ranks.set(n.id, 0);
    });

    const maxS2Rank = Math.max(...Array.from(stage2Ranks.values()), 0);
    const stage2Rows: DAGNode[][] = [];
    for (let r = 0; r <= maxS2Rank; r++) {
      stage2Rows.push(stage2Nodes.filter((n) => stage2Ranks.get(n.id) === r));
    }

    // Assemble all deterministic layout rows:
    // Stage 1: Row 0 (and Row 1 if subjects have prereqs)
    // Stage 2: Rows for each sub-tier
    // Stage 3: Applied Projects Row
    // Stage 4: Target Career Goal Row
    const stageRowsMap: { stageId: string; title: string; number: number; rows: DAGNode[][] }[] = [
      {
        stageId: 'stage-1',
        title: 'High School Foundations & Math',
        number: 1,
        rows: stage1Row1.length > 0 ? [stage1Row0, stage1Row1] : [stage1Row0],
      },
      {
        stageId: 'stage-2',
        title: 'Core Competencies & Architecture',
        number: 2,
        rows: stage2Rows.filter((r) => r.length > 0),
      },
      {
        stageId: 'stage-3',
        title: 'Applied Portfolio Capstone',
        number: 3,
        rows: stage3Nodes.length > 0 ? [stage3Nodes] : [],
      },
      {
        stageId: 'stage-4',
        title: 'Target Industry Career',
        number: 4,
        rows: stage4Nodes.length > 0 ? [stage4Nodes] : [],
      },
    ];

    // Position nodes onto a consistent, centered horizontal grid per row
    const positionedNodes: GridPositionedNode[] = [];
    const nodePosMap = new Map<string, { x: number; y: number }>();
    const bands: StageBand[] = [];

    let currentY = 40;
    let globalRowIdx = 0;

    stageRowsMap.forEach((stage) => {
      if (stage.rows.length === 0) return;

      const stageStartY = currentY;
      const stageHeaderH = 36;
      currentY += stageHeaderH + STAGE_PADDING_Y;

      stage.rows.forEach((rowNodes) => {
        // Horizontal ordering: Left (Alternatives/Design) -> Center (Critical Path) -> Right (Systems/Math/Data)
        const sortedInRow = [...rowNodes].sort((a, b) => {
          const aAlt = isAltMap.get(a.id) ? -1 : 0;
          const bAlt = isAltMap.get(b.id) ? -1 : 0;
          if (aAlt !== bAlt) return aAlt - bAlt;

          const aCrit = criticalPath.includes(a.id) ? 0 : 1;
          const bCrit = criticalPath.includes(b.id) ? 0 : 1;
          return aCrit - bCrit;
        });

        const count = sortedInRow.length;
        const totalRowWidth = count * NODE_WIDTH + (count - 1) * HORIZONTAL_GAP;
        const startX = Math.max(30, (CANVAS_WIDTH - totalRowWidth) / 2);

        sortedInRow.forEach((node, colIdx) => {
          const x = startX + colIdx * (NODE_WIDTH + HORIZONTAL_GAP);
          const y = currentY;
          const isCrit = criticalPath.includes(node.id);

          const pNode: GridPositionedNode = {
            node,
            x,
            y,
            width: NODE_WIDTH,
            height: NODE_HEIGHT,
            rowIdx: globalRowIdx,
            stageId: stage.stageId,
            isAlternative: isAltMap.get(node.id) || false,
            isCritical: isCrit,
            isNextBest: nextBestSkillId === node.id,
            isProven: node.status === 'proven',
            isInProgress: node.status === 'in_progress' || nextBestSkillId === node.id,
          };

          positionedNodes.push(pNode);
          nodePosMap.set(node.id, { x, y });
        });

        currentY += NODE_HEIGHT + ROW_GAP;
        globalRowIdx++;
      });

      // Remove the last ROW_GAP and add stage bottom padding
      currentY = currentY - ROW_GAP + STAGE_PADDING_Y;
      const stageTotalH = currentY - stageStartY;

      bands.push({
        id: stage.stageId,
        number: stage.number,
        title: stage.title,
        topY: stageStartY,
        height: stageTotalH,
        color:
          stage.number === 1
            ? '#6366F1'
            : stage.number === 2
            ? '#3B82F6'
            : stage.number === 3
            ? '#10B981'
            : '#8B5CF6',
      });

      currentY += STAGE_MARGIN_BOTTOM;
    });

    // 4. Route Edges: Strictly top-to-bottom, smooth cubic beziers, clean semantic markers
    const routedEdgesList: RoutedEdge[] = [];
    topicEdges.forEach((e) => {
      const srcPos = nodePosMap.get(e.source);
      const dstPos = nodePosMap.get(e.target);
      if (!srcPos || !dstPos) return;

      const srcNode = nodeMap.get(e.source);
      const dstNode = nodeMap.get(e.target);
      if (!srcNode || !dstNode) return;

      const isSrcCrit = criticalPath.includes(e.source);
      const isDstCrit = criticalPath.includes(e.target);
      const isCriticalEdge = e.is_critical_path || (isSrcCrit && isDstCrit);
      const isAlternativeBranch = isAltMap.get(e.source) || false;
      const isProvesRole = e.label === 'PROVES_PORTFOLIO_FOR_ROLE' || dstNode.type === 'goal';

      // Connect bottom-center of source to top-center of destination
      const startX = srcPos.x + NODE_WIDTH / 2;
      const startY = srcPos.y + NODE_HEIGHT;
      const endX = dstPos.x + NODE_WIDTH / 2;
      const endY = dstPos.y;

      let pathD = '';
      const deltaY = endY - startY;

      if (Math.abs(startX - endX) < 4) {
        pathD = `M ${startX} ${startY} L ${endX} ${endY}`;
      } else {
        const cpY1 = startY + Math.max(16, deltaY * 0.45);
        const cpY2 = endY - Math.max(16, deltaY * 0.45);
        pathD = `M ${startX} ${startY} C ${startX} ${cpY1}, ${endX} ${cpY2}, ${endX} ${endY}`;
      }

      if (isProvesRole) {
        routedEdgesList.push({
          id: e.id,
          sourceId: e.source,
          targetId: e.target,
          pathD,
          strokeColor: '#059669',
          strokeWidth: 3.0,
          markerId: 'arrow-proves-role',
          relationType: 'proves_role',
        });
      } else if (isAlternativeBranch) {
        routedEdgesList.push({
          id: e.id,
          sourceId: e.source,
          targetId: e.target,
          pathD,
          strokeColor: '#9333EA',
          strokeWidth: 1.8,
          strokeDasharray: '5 4',
          markerId: 'arrow-alternative',
          relationType: 'alternative',
        });
      } else if (isCriticalEdge) {
        routedEdgesList.push({
          id: e.id,
          sourceId: e.source,
          targetId: e.target,
          pathD,
          strokeColor: '#D97706',
          strokeWidth: 2.5,
          markerId: 'arrow-critical',
          relationType: 'critical',
        });
      } else {
        routedEdgesList.push({
          id: e.id,
          sourceId: e.source,
          targetId: e.target,
          pathD,
          strokeColor: '#475569',
          strokeWidth: 2.0,
          markerId: 'arrow-required',
          relationType: 'required',
        });
      }
    });

    const totalHeight = currentY + 30;

    return {
      layoutNodes: positionedNodes,
      layoutEdges: routedEdgesList,
      stageBands: bands,
      bounds: { width: CANVAS_WIDTH, height: Math.max(640, totalHeight) },
    };
  }, [topicNodes, topicEdges, criticalPath, nextBestSkillId]);

  // Auto-center and fit diagram inside viewport on mount and resize
  useEffect(() => {
    if (viewportRef.current && bounds.width > 0) {
      const clientW = viewportRef.current.clientWidth;
      if (clientW > 0) {
        const targetScale = Math.min(1.05, Math.max(0.65, (clientW - 32) / bounds.width));
        setZoom(+targetScale.toFixed(2));
        const offsetX = Math.max(0, (clientW - bounds.width * targetScale) / 2);
        setPan({ x: Math.round(offsetX), y: 16 });
      }
    }
  }, [bounds.width]);

  // Fit to screen calculation
  const handleFitToScreen = () => {
    if (!viewportRef.current) return;
    const clientW = viewportRef.current.clientWidth - 48;
    const clientH = viewportRef.current.clientHeight - 48;
    const scaleW = clientW / bounds.width;
    const scaleH = clientH / bounds.height;
    const scale = Math.min(1.15, Math.max(0.42, Math.min(scaleW, scaleH)));
    setZoom(+scale.toFixed(2));

    const offsetX = Math.max(0, (clientW - bounds.width * scale) / 2);
    setPan({ x: Math.round(offsetX), y: 16 });
  };

  // Applicable roadmap learning topics (competencies and capstone projects)
  const applicableTopics = useMemo(() => {
    const list = topicNodes.filter((n) => n.type === 'skill' || n.type === 'project');
    return list.length > 0 ? list : topicNodes.filter((n) => n.type !== 'goal');
  }, [topicNodes]);

  const totalTopics = applicableTopics.length;
  const completedTopics = applicableTopics.filter((n) => n.status === 'proven').length;
  const progressPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div
      ref={containerRef}
      data-flowchart-container="true"
      className={`flowchart-typography-preserve w-full rounded-2xl bg-white border border-slate-200/90 select-none text-left shadow-2xs transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none p-6 bg-slate-50 overflow-hidden' : 'p-6 space-y-6'
      }`}
    >
      {/* Top Header & Toolbar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
              Deterministic Layered Roadmap
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
              {completedTopics} / {totalTopics} Done ({progressPct}%)
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mt-1 flex items-center space-x-2">
            <span>{roadmapTitle} Path</span>
            <span className="text-xs text-slate-400 font-normal">
              (Foundations → Core Competencies → Applied Projects → Career Outcome)
            </span>
          </h2>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Real-time topic search */}
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Find topic in roadmap..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-sans"
            />
          </div>

          {/* Flowchart vs Outline View Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('flowchart')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all ${
                viewMode === 'flowchart'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Interactive Visual Roadmap"
            >
              <GitBranch className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Flow</span>
            </button>
            <button
              onClick={() => setViewMode('outline')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all ${
                viewMode === 'outline'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Accessible Outline Syllabus"
            >
              <List className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Outline</span>
            </button>
          </div>

          {/* Pan & Zoom Controls */}
          <div className="flex items-center space-x-1 bg-slate-50 border border-slate-200 rounded-xl p-1">
            <button
              onClick={handleZoomOut}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-600 hover:text-slate-900"
              title="Reset View"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={handleZoomIn}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleFitToScreen}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
              title="Fit to Screen"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Semantic Legend Bar: Topics & Exact Rendered Edge Semantics */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 text-xs bg-slate-50/80 p-3 rounded-xl border border-slate-200/80 font-medium">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono mr-1">Topics:</span>

          <div className="flex items-center space-x-1.5 bg-amber-50 px-2 py-0.5 rounded border border-amber-300 text-amber-900">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 border border-amber-600" />
            <span className="text-[10px] font-semibold">Core Mandatory</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 text-purple-900">
            <span className="w-2.5 h-2.5 rounded-sm bg-purple-300 border border-purple-500" />
            <span className="text-[10px] font-semibold">Alternative Elective</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 text-emerald-900">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span className="text-[10px] font-semibold">Done / Mastered</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-sky-50 px-2 py-0.5 rounded border border-sky-300 text-sky-900">
            <Clock className="w-3 h-3 text-sky-600" />
            <span className="text-[10px] font-semibold">In Progress</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t lg:border-t-0 pt-2 lg:pt-0 border-slate-200">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono mr-1">Arrows:</span>

          <div className="flex items-center space-x-1 text-slate-700 text-[10px] font-mono">
            <span className="font-bold text-slate-600">──►</span>
            <span>Required Prerequisite</span>
          </div>

          <div className="flex items-center space-x-1 text-amber-700 text-[10px] font-mono">
            <span className="font-bold text-amber-600">──►</span>
            <span>Core Sequence</span>
          </div>

          <div className="flex items-center space-x-1 text-purple-700 text-[10px] font-mono">
            <span className="font-bold text-purple-600">┄┄►</span>
            <span>Alternative Branch</span>
          </div>

          <div className="flex items-center space-x-1 text-emerald-700 text-[10px] font-mono">
            <span className="font-bold text-emerald-600">━━►</span>
            <span>Proves Role</span>
          </div>
        </div>
      </div>

      {/* OUTLINE MODE */}
      {viewMode === 'outline' && (
        <div className="space-y-4 max-w-3xl mx-auto py-2">
          {categories.map((cat, idx) => {
            const isCollapsed = collapsedCategories[cat.category_id];
            const catNodes = cat.nodes.filter((n) => ['subject', 'skill', 'project', 'goal'].includes(n.type));

            return (
              <div
                key={cat.category_id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => toggleCategory(cat.category_id)}
                  className="w-full p-4 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-800 font-bold text-xs flex items-center justify-center font-mono border border-indigo-300">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold text-slate-900">{cat.title}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                    <span>{catNodes.length} topics</span>
                    {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {!isCollapsed && (
                  <div className="divide-y divide-slate-100">
                    {catNodes.map((node) => {
                      const isProven = node.status === 'proven';
                      const isNextBest = nextBestSkillId === node.id;
                      const matchesSearch =
                        !searchQuery ||
                        node.label.toLowerCase().includes(searchQuery.toLowerCase());

                      if (!matchesSearch) return null;

                      return (
                        <div
                          key={node.id}
                          onClick={() => onSelectNode(node)}
                          className="p-3.5 hover:bg-indigo-50/40 transition-colors flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center space-x-3">
                            {isProven ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : isNextBest ? (
                              <Clock className="w-4 h-4 text-sky-600" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-300" />
                            )}
                            <div>
                              <div className="text-xs font-bold text-slate-800">{node.label}</div>
                              <div className="text-[10px] text-slate-400 font-mono">
                                {node.category || node.type}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 text-slate-400">
                            <span className="text-[10px] font-mono">
                              {isProven ? 'Mastered' : isNextBest ? 'Next Step' : 'To Learn'}
                            </span>
                            <BookOpen className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CONTINUOUS DETERMINISTIC LAYERED CANVAS */}
      {viewMode === 'flowchart' && (
        <div
          ref={viewportRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#FBFBFD] select-none cursor-grab active:cursor-grabbing transition-colors ${
            isFullscreen ? 'h-[calc(100vh-140px)]' : 'h-[740px]'
          }`}
        >
          {/* Subtle Grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Scaled & Panned Canvas Layer */}
          <div
            className="absolute origin-top-left transition-transform duration-75 ease-out"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              width: bounds.width,
              height: bounds.height,
            }}
          >
            {/* Stage Boundary Containers & Aligned Headers */}
            {stageBands.map((band) => (
              <div
                key={band.id}
                style={{
                  position: 'absolute',
                  left: '20px',
                  top: `${band.topY}px`,
                  width: `${bounds.width - 40}px`,
                  height: `${band.height}px`,
                }}
                className="rounded-2xl border border-slate-200/60 bg-white/40 pointer-events-none z-0"
              >
                {/* Stage Header Badge */}
                <div className="absolute top-3 left-4 flex items-center space-x-2 px-2.5 py-1 rounded-md bg-white border border-slate-200/90 shadow-2xs text-[10px] font-bold text-slate-700 tracking-wider uppercase font-mono">
                  <span
                    className="w-4 h-4 rounded text-white flex items-center justify-center text-[9px] font-bold"
                    style={{ backgroundColor: band.color }}
                  >
                    0{band.number}
                  </span>
                  <span>{band.title}</span>
                </div>
              </div>
            ))}

            {/* SVG Connector Edges (Z-Index 0, behind node boxes) */}
            <svg
              className="absolute inset-0 pointer-events-none z-0"
              width={bounds.width}
              height={bounds.height}
              style={{ overflow: 'visible' }}
            >
              <defs>
                <marker
                  id="arrow-required"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569" />
                </marker>

                <marker
                  id="arrow-critical"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D97706" />
                </marker>

                <marker
                  id="arrow-alternative"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 2 L 8 5 L 0 8 z" fill="#9333EA" />
                </marker>

                <marker
                  id="arrow-proves-role"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669" />
                </marker>
              </defs>

              {layoutEdges.map((edge) => {
                const isHovered = hoveredNodeId === edge.sourceId || hoveredNodeId === edge.targetId;
                const isSelected = selectedNodeId === edge.sourceId || selectedNodeId === edge.targetId;

                const strokeColor = isSelected
                  ? '#4F46E5'
                  : isHovered
                  ? '#0284C7'
                  : edge.strokeColor;

                const strokeWidth = isSelected || isHovered ? edge.strokeWidth + 1 : edge.strokeWidth;

                return (
                  <path
                    key={edge.id}
                    d={edge.pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={edge.strokeDasharray}
                    markerEnd={`url(#${edge.markerId})`}
                    className="transition-colors duration-200"
                  />
                );
              })}
            </svg>

            {/* Individual Topic Node Boxes (Z-Index 10, strictly in front of lines) */}
            {layoutNodes.map((pNode) => {
              const { node, x, y, width, height, isAlternative, isCritical, isNextBest, isProven, isInProgress } = pNode;
              const isSelected = selectedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const matchesSearch =
                searchQuery.trim().length > 0 &&
                node.label.toLowerCase().includes(searchQuery.toLowerCase());
              const isDimmed = searchQuery.trim().length > 0 && !matchesSearch;

              let boxStyles = '';
              let badgeColor = '';
              let typeTag = 'REQUIRED';

              if (node.type === 'goal') {
                boxStyles = 'bg-slate-900 text-white border-slate-950 hover:bg-slate-800 shadow-md';
                badgeColor = 'bg-purple-900/80 text-purple-200 border-purple-700';
                typeTag = 'CAREER GOAL';
              } else if (node.type === 'project') {
                boxStyles = 'bg-[#ECFDF5] text-[#065F46] border-[#059669] hover:bg-[#D1FAE5] shadow-sm';
                badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                typeTag = 'CAPSTONE PROJECT';
              } else if (isAlternative) {
                boxStyles = 'bg-[#FAF5FF] text-[#581C87] border-[#C084FC] hover:bg-[#F3E8FF] shadow-2xs';
                badgeColor = 'bg-purple-100 text-purple-800 border-purple-300';
                typeTag = 'ALTERNATIVE ELECTIVE';
              } else if (isProven) {
                boxStyles = 'bg-[#ECFDF5] text-[#065F46] border-[#10B981] hover:bg-[#D1FAE5] shadow-2xs';
                badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                typeTag = 'COMPLETED';
              } else if (isNextBest || isInProgress) {
                boxStyles = 'bg-[#F0F9FF] text-[#0369A1] border-[#0284C7] hover:bg-[#E0F2FE] shadow-2xs';
                badgeColor = 'bg-sky-100 text-sky-800 border-sky-300';
                typeTag = 'IN PROGRESS';
              } else if (isCritical) {
                boxStyles = 'bg-[#FEF3C7] text-[#78350F] border-[#D97706] hover:bg-[#FDE68A] shadow-2xs';
                badgeColor = 'bg-amber-200/80 text-amber-900 border-amber-400';
                typeTag = 'CORE PREREQUISITE';
              } else if (node.type === 'subject') {
                boxStyles = 'bg-[#F8FAFC] text-[#334155] border-[#94A3B8] hover:bg-slate-100 shadow-2xs';
                badgeColor = 'bg-slate-200 text-slate-700 border-slate-300';
                typeTag = 'FOUNDATION';
              } else {
                boxStyles = 'bg-white text-slate-800 border-slate-300 hover:border-slate-400 shadow-2xs';
                badgeColor = 'bg-slate-100 text-slate-700 border-slate-200';
                typeTag = 'PREREQUISITE';
              }

              return (
                <div
                  key={node.id}
                  data-node-id={node.id}
                  tabIndex={0}
                  role="button"
                  onClick={() => onSelectNode(node)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onSelectNode(node);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    left: `${x}px`,
                    top: `${y}px`,
                    width: `${width}px`,
                    height: `${height}px`,
                  }}
                  className={`px-3 py-2 rounded-xl border-2 text-left transition-all cursor-pointer select-none flex flex-col justify-between z-10 ${boxStyles} ${
                    matchesSearch
                      ? 'ring-4 ring-amber-400 border-amber-600 scale-[1.04] z-30'
                      : isSelected
                      ? 'ring-4 ring-indigo-500/40 border-indigo-600 scale-[1.03] z-20'
                      : isHovered
                      ? 'scale-[1.02] shadow-sm z-20'
                      : ''
                  } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                >
                  {/* Top meta row */}
                  <div className="flex items-center justify-between text-[9px] font-mono leading-none">
                    <span className={`px-1.5 py-0.5 rounded font-bold uppercase border ${badgeColor}`}>
                      {typeTag}
                    </span>

                    {/* Status icon */}
                    {isProven ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : isNextBest || isInProgress ? (
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
                      </span>
                    ) : isCritical ? (
                      <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
                    ) : (
                      <Circle className="w-3 h-3 text-slate-400 shrink-0" />
                    )}
                  </div>

                  {/* Topic Title */}
                  <div className="text-xs font-bold truncate leading-tight mt-0.5" title={node.label}>
                    {node.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Canvas Quick Controls (Zoom, Fit, Reset) */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center space-x-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-xl border border-slate-200 shadow-sm text-xs text-slate-600">
            <button
              onClick={handleZoomOut}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[11px] font-mono font-bold text-slate-800">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-3.5 bg-slate-200 mx-0.5" />
            <button
              onClick={handleFitToScreen}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
              title="Fit to Screen"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
