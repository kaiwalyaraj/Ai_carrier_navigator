'use client';

import React, { useState, useEffect } from 'react';
import { LandingHero } from '@/components/landing/LandingHero';
import { Navbar } from '@/components/Navbar';
import { Sidebar, TabType } from '@/components/Sidebar';
import { StatCards } from '@/components/StatCards';
import { RoadmapFlowchart } from '@/components/canvas/RoadmapFlowchart';
import { BentoMatrixView } from '@/components/views/BentoMatrixView';
import { SkillGapDashboardView } from '@/components/views/SkillGapDashboardView';
import { FreeCourseCatalogView } from '@/components/views/FreeCourseCatalogView';
import { LearnerDashboardView } from '@/components/views/LearnerDashboardView';
import { RoadmapOverviewView } from '@/components/views/RoadmapOverviewView';
import { CounselorCockpit } from '@/components/stakeholders/CounselorCockpit';
import { ParentDashboard } from '@/components/stakeholders/ParentDashboard';
import { ResourceDrawer } from '@/components/drawers/ResourceDrawer';
import { WhatIfSwitchboard } from '@/components/drawers/WhatIfSwitchboard';
import { CuriosityIntakeModal } from '@/components/intake/CuriosityIntakeModal';
import { MentorChatSheet } from '@/components/mentor/MentorChatSheet';
import {
  fetchCareers,
  generateRoadmapDAG,
  fetchStudentProfile,
  fetchStudentSkills,
  updateSkillState,
} from '@/lib/api';
import {
  getStreamDefaultSubjects,
  isCareerEligible,
  getTopEligibleCareer,
} from '@/lib/eligibility';
import { CareerRole, LearningDAGResponse, DAGNode } from '@/types';
import { Zap, MessageSquare } from 'lucide-react';

export default function HomePage() {
  // Landing page is the initial entry point for fresh visits
  const [showLanding, setShowLanding] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<TabType>('careers');
  const [careers, setCareers] = useState<CareerRole[]>([]);
  const [activeCareerId, setActiveCareerId] = useState<string>('role-fullstack-dev');
  const [studentName, setStudentName] = useState<string>('Aarav Sharma');
  const [grade, setGrade] = useState<number>(10);
  const [stream, setStream] = useState<string>('Science-PCM');

  // Persistent student mastery & curriculum state
  const [provenSkillIds, setProvenSkillIds] = useState<string[]>([
    'sk-cbse-math-10',
    'sk-cbse-phys-11',
  ]);
  const [inProgressSkillIds, setInProgressSkillIds] = useState<string[]>([]);
  const [activeSubjects, setActiveSubjects] = useState<string[]>([
    'Mathematics',
    'Physics',
    'Computer Science',
    'English',
  ]);

  const [dagData, setDagData] = useState<LearningDAGResponse | null>(null);
  const [selectedNode, setSelectedNode] = useState<DAGNode | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Modals & Drawers
  const [isWhatIfOpen, setIsWhatIfOpen] = useState<boolean>(false);
  const [isIntakeOpen, setIsIntakeOpen] = useState<boolean>(false);
  const [isMentorOpen, setIsMentorOpen] = useState<boolean>(false);

  // Initial Data Initialization
  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      try {
        let initialCareer = 'role-fullstack-dev';
        let initialLanding = true;

        if (typeof window !== 'undefined') {
          const params = new URLSearchParams(window.location.search);
          const tabParam = params.get('tab') as TabType;
          if (
            tabParam &&
            [
              'careers',
              'skillgap',
              'flowchart',
              'roadmaps',
              'overview',
              'dashboard',
              'courses',
              'counselor',
              'parent',
            ].includes(tabParam)
          ) {
            setActiveTab(tabParam);
            initialLanding = false;
          }

          const storedLanding = sessionStorage.getItem('pathcraft_show_landing');
          if (params.get('landing') === 'true') {
            initialLanding = true;
          } else if (params.get('landing') === 'false') {
            initialLanding = false;
          } else if (storedLanding !== null) {
            initialLanding = storedLanding === 'true';
          } else if (
            tabParam ||
            params.get('career') ||
            params.get('roadmap') ||
            params.get('intake') ||
            params.get('whatif')
          ) {
            initialLanding = false;
          } else {
            initialLanding = true;
          }

          if (params.get('intake') === 'true') {
            setIsIntakeOpen(true);
            initialLanding = false;
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete('intake');
            window.history.replaceState({}, '', cleanUrl.toString());
          }
          if (params.get('whatif') === 'true') {
            setIsWhatIfOpen(true);
            initialLanding = false;
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete('whatif');
            window.history.replaceState({}, '', cleanUrl.toString());
          }

          const careerParam = params.get('career') || params.get('roadmap');
          if (careerParam) {
            initialCareer = careerParam;
            setActiveCareerId(careerParam);
          }

          const streamParam = params.get('stream');
          if (streamParam) {
            setStream(streamParam);
            setActiveSubjects(getStreamDefaultSubjects(streamParam));
          }
        }

        setShowLanding(initialLanding);

        // Fetch careers and student persistence from backend SQLite
        const [roles, persistedSkills, persistedProfile] = await Promise.all([
          fetchCareers(),
          fetchStudentSkills('demo-learner-01'),
          fetchStudentProfile('demo-learner-01'),
        ]);

        setCareers(roles);

        let curProven = ['sk-cbse-math-10', 'sk-cbse-phys-11'];
        let curInProgress: string[] = [];

        if (
          persistedSkills?.proven &&
          Array.isArray(persistedSkills.proven) &&
          persistedSkills.proven.length > 0
        ) {
          curProven = persistedSkills.proven;
          setProvenSkillIds(persistedSkills.proven);
        }
        if (
          persistedSkills?.in_progress &&
          Array.isArray(persistedSkills.in_progress)
        ) {
          curInProgress = persistedSkills.in_progress;
          setInProgressSkillIds(persistedSkills.in_progress);
        }
        if (persistedProfile?.full_name) {
          setStudentName(persistedProfile.full_name);
        }

        // Generate initial DAG
        const initialDAG = await generateRoadmapDAG(
          initialCareer,
          curProven,
          curInProgress,
          activeSubjects
        );
        setDagData(initialDAG);
      } catch (err) {
        console.error('Error initializing application data:', err);
      } finally {
        setLoading(false);
      }
    };

    initData();
  }, []);

  // Handle Persona selected from Landing Page (Entry 01, 02, or 03)
  const handlePersonaSelected = async (personaData: {
    studentType: 'curiosity' | 'goal' | 'stream' | 'counselor' | 'parent';
    grade: number;
    stream?: string;
    careerId: string;
    studentName: string;
    interests?: string[];
  }) => {
    setStudentName(personaData.studentName || 'Learner');
    setGrade(personaData.grade);
    if (personaData.stream) setStream(personaData.stream);
    setActiveCareerId(personaData.careerId);

    const streamSubjects = personaData.stream
      ? getStreamDefaultSubjects(personaData.stream)
      : [...activeSubjects];
    setActiveSubjects(streamSubjects);

    setShowLanding(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('pathcraft_show_landing', 'false');
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('landing');
      cleanUrl.searchParams.delete('intake');
      cleanUrl.searchParams.delete('whatif');
      window.history.replaceState({}, '', cleanUrl.toString());
    }

    // Direct routing based on entry point
    if (personaData.studentType === 'curiosity') {
      // Entry 01: Open Curiosity Assessment
      setIsIntakeOpen(true);
      setActiveTab('skillgap');
    } else if (personaData.studentType === 'stream') {
      // Entry 03: Open What-If Switchboard
      setIsWhatIfOpen(true);
      setActiveTab('skillgap');
    } else if (personaData.studentType === 'counselor') {
      setActiveTab('counselor');
    } else if (personaData.studentType === 'parent') {
      setActiveTab('parent');
    } else {
      // Entry 02: Open Skill-Gap Dashboard or Career Trees
      setActiveTab('skillgap');
    }

    try {
      const dag = await generateRoadmapDAG(
        personaData.careerId,
        provenSkillIds,
        inProgressSkillIds,
        streamSubjects
      );
      setDagData(dag);
    } catch (err) {
      console.error('Error generating DAG after persona selection:', err);
    }
  };

  // Change active academic stream
  const handleSelectStream = async (newStream: string) => {
    setStream(newStream);
    const newSubjects = getStreamDefaultSubjects(newStream);
    setActiveSubjects(newSubjects);
    setLoading(true);

    try {
      const curCareer = careers.find((c) => c.id === activeCareerId);
      let targetCareerId = activeCareerId;

      // If currently selected career is not eligible under the new stream, select the top eligible career
      if (curCareer && !isCareerEligible(curCareer, newSubjects)) {
        const topEligible = getTopEligibleCareer(careers, newSubjects);
        if (topEligible) {
          targetCareerId = topEligible.id;
          setActiveCareerId(targetCareerId);
        }
      }

      const dag = await generateRoadmapDAG(
        targetCareerId,
        provenSkillIds,
        inProgressSkillIds,
        newSubjects
      );
      setDagData(dag);

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('career', targetCareerId);
        url.searchParams.set('stream', newStream);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (err) {
      console.error('Error switching stream:', err);
    } finally {
      setLoading(false);
    }
  };

  // Change active career role
  const handleSelectCareer = async (careerId: string) => {
    setActiveCareerId(careerId);
    setLoading(true);
    try {
      const dag = await generateRoadmapDAG(
        careerId,
        provenSkillIds,
        inProgressSkillIds,
        activeSubjects
      );
      setDagData(dag);

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('career', careerId);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (err) {
      console.error('Error changing career:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle skill status change (Done / Learning / Reset) with persistence
  const handleSkillStatusChanged = async (
    skillId: string,
    newStatus: 'PROVEN' | 'IN_PROGRESS' | 'MISSING'
  ) => {
    let updatedProven = [...provenSkillIds];
    let updatedInProgress = [...inProgressSkillIds];

    if (newStatus === 'PROVEN') {
      if (!updatedProven.includes(skillId)) updatedProven.push(skillId);
      updatedInProgress = updatedInProgress.filter((id) => id !== skillId);
    } else if (newStatus === 'IN_PROGRESS') {
      if (!updatedInProgress.includes(skillId)) updatedInProgress.push(skillId);
      updatedProven = updatedProven.filter((id) => id !== skillId);
    } else {
      updatedProven = updatedProven.filter((id) => id !== skillId);
      updatedInProgress = updatedInProgress.filter((id) => id !== skillId);
    }

    // Persist to SQLite backend FIRST
    await updateSkillState(skillId, newStatus);

    // Update local state after successful response
    setProvenSkillIds(updatedProven);
    setInProgressSkillIds(updatedInProgress);

    // Regenerate synchronized learning DAG
    const dag = await generateRoadmapDAG(
      activeCareerId,
      updatedProven,
      updatedInProgress,
      activeSubjects
    );
    setDagData(dag);

    if (selectedNode && selectedNode.id === skillId) {
      const updatedNode = dag.nodes.find((n) => n.id === skillId);
      if (updatedNode) setSelectedNode(updatedNode);
    }
  };

  // Apply simulated subjects from What-If Switchboard
  const handleApplySubjects = async (newSubjects: string[]) => {
    setActiveSubjects(newSubjects);
    setLoading(true);
    try {
      const dag = await generateRoadmapDAG(
        activeCareerId,
        provenSkillIds,
        inProgressSkillIds,
        newSubjects
      );
      setDagData(dag);
      setIsWhatIfOpen(false);
    } catch (err) {
      console.error('Error applying simulated electives:', err);
    } finally {
      setLoading(false);
    }
  };

  // Navigate directly to a roadmap topic from Skill-Gap Dashboard
  const handleNavigateToRoadmapTopic = (nodeId: string) => {
    setActiveTab('flowchart');
    if (dagData) {
      const target = dagData.nodes.find((n) => n.id === nodeId);
      if (target) {
        setSelectedNode(target);
      }
    }
  };

  const activeCareer =
    dagData?.target_career ||
    careers.find((c) => c.id === activeCareerId) || {
      id: 'role-fullstack-dev',
      slug: 'full-stack-developer',
      title: 'Full-stack Software Engineer',
      domain_category: 'Software & Web Systems',
      emerging_score: 8.9,
      ai_resilience_score: 8.4,
      projected_10yr_growth_pct: 26.5,
      salary_entry_usd: 85000,
      salary_mid_usd: 135000,
      salary_senior_usd: 195000,
      day_in_the_life_desc:
        'Architects end-to-end web applications, crafts performant client interfaces, and deploys scalable microservices.',
      required_streams: ['Science-PCM'],
      required_high_school_subjects: ['Mathematics', 'Computer Science'],
      degree_options: ['B.Tech in Computer Science'],
      key_competency_ids: [],
      key_project_ids: [],
      pivot_options: [],
    };

  // Single Documented Completion Formula:
  // completion percentage = completed applicable topics / total applicable topics × 100
  const applicableTopics = (dagData?.nodes || []).filter(
    (n) => n.type === 'skill' || n.type === 'project'
  );
  const totalApplicableCount = applicableTopics.length > 0 ? applicableTopics.length : 11;
  const completedApplicableCount = applicableTopics.filter((n) => n.status === 'proven').length;
  const unifiedCompletionPct =
    dagData?.completion_percentage !== undefined
      ? dagData.completion_percentage
      : Math.round((completedApplicableCount / totalApplicableCount) * 100);

  // 1. RENDER ORIGINAL LANDING PAGE (When showLanding === true)
  if (showLanding) {
    return (
      <LandingHero
        onSelectPersona={handlePersonaSelected}
        careers={careers}
      />
    );
  }

  // 2. RENDER WORKSPACE (When exploring or learning)
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      {/* Top Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeGoalTitle={activeCareer.title}
        studentName={studentName}
        careers={careers}
        activeCareerId={activeCareerId}
        onSelectCareer={handleSelectCareer}
        onNavigate={(tab) => {
          if (tab === 'mentor') {
            setIsMentorOpen(true);
          } else {
            setActiveTab(tab);
            if (typeof window !== 'undefined') {
              const url = new URL(window.location.href);
              url.searchParams.set('tab', tab);
              window.history.replaceState({}, '', url.toString());
            }
          }
        }}
        activeTab={activeTab}
        onReturnHome={() => {
          setShowLanding(true);
          if (typeof window !== 'undefined') {
            sessionStorage.setItem('pathcraft_show_landing', 'true');
          }
        }}
        onOpenIntake={() => setIsIntakeOpen(true)}
        onOpenWhatIf={() => setIsWhatIfOpen(true)}
      />

      {/* Main Workspace Body */}
      <div className="flex-1 flex w-full max-w-[1720px] mx-auto">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'mentor') {
              setIsMentorOpen(true);
            } else {
              setActiveTab(tab);
              if (typeof window !== 'undefined') {
                const url = new URL(window.location.href);
                url.searchParams.set('tab', tab);
                window.history.replaceState({}, '', url.toString());
              }
            }
          }}
          activeRoadmapTitle={activeCareer.title}
          enrolledCount={1}
          onOpenIntake={() => setIsIntakeOpen(true)}
          onOpenWhatIf={() => setIsWhatIfOpen(true)}
          onReturnHome={() => {
            setShowLanding(true);
            if (typeof window !== 'undefined') {
              sessionStorage.setItem('pathcraft_show_landing', 'true');
            }
          }}
        />

        {/* Center Viewport */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-full text-left">
          {/* Executive Stat Cards */}
          <StatCards
            career={activeCareer}
            readinessPct={dagData?.readiness_score || 15}
            completionPct={unifiedCompletionPct}
            nextBestSkill={dagData?.next_best_skill}
            onOpenNextSkill={() => {
              if (dagData?.next_best_skill) {
                setActiveTab('flowchart');
                setSelectedNode(dagData.next_best_skill);
              }
            }}
            onViewSyllabus={() => setActiveTab('overview')}
            totalTopicsCount={totalApplicableCount}
            completedTopicsCount={completedApplicableCount}
          />

          {/* Tab Views */}
          <div className="mt-4">
            {/* View 1: Career Trees & Directory with Live Eligibility & Comparison */}
            {activeTab === 'careers' && (
              <BentoMatrixView
                careers={careers}
                activeCareerId={activeCareerId}
                onSelectCareer={(id) => {
                  handleSelectCareer(id);
                  setActiveTab('skillgap');
                }}
                onSelectStream={handleSelectStream}
                onOpenSkillGap={(id) => {
                  handleSelectCareer(id);
                  setActiveTab('skillgap');
                }}
                onOpenRoadmap={(id) => {
                  handleSelectCareer(id);
                  setActiveTab('flowchart');
                }}
                searchQuery={searchQuery}
                activeSubjects={activeSubjects}
                activeStream={stream}
              />
            )}

            {/* View 2: Skill-Gap Dashboard */}
            {activeTab === 'skillgap' && (
              <SkillGapDashboardView
                career={activeCareer}
                dagData={dagData}
                studentName={studentName}
                grade={grade}
                stream={stream}
                activeSubjects={activeSubjects}
                provenSkillIds={provenSkillIds}
                inProgressSkillIds={inProgressSkillIds}
                onNavigateToRoadmapTopic={handleNavigateToRoadmapTopic}
                onOpenWhatIf={() => setIsWhatIfOpen(true)}
              />
            )}

            {/* View 3: Interactive Node-and-Edge Roadmap (RoadmapFlowchart) */}
            {activeTab === 'flowchart' && dagData && (
              <RoadmapFlowchart
                categories={dagData.flowchart_categories}
                criticalPath={dagData.critical_path}
                onSelectNode={(node) => setSelectedNode(node)}
                selectedNodeId={selectedNode?.id}
                nextBestSkillId={dagData.next_best_skill?.id}
                nodes={dagData.nodes}
                edges={dagData.edges}
              />
            )}

            {/* View 4: Roadmap Directory */}
            {activeTab === 'roadmaps' && (
              <BentoMatrixView
                careers={careers}
                activeCareerId={activeCareerId}
                onSelectCareer={handleSelectCareer}
                onSelectStream={handleSelectStream}
                searchQuery={searchQuery}
                activeSubjects={activeSubjects}
                activeStream={stream}
              />
            )}

            {/* View 5: Roadmap Syllabus */}
            {activeTab === 'overview' && (
              <RoadmapOverviewView
                career={activeCareer}
                categories={dagData?.flowchart_categories || []}
                completionPct={unifiedCompletionPct}
                onStartRoadmap={() => setActiveTab('flowchart')}
                onExploreAll={() => setActiveTab('careers')}
              />
            )}

            {/* View 6: Learner Dashboard */}
            {activeTab === 'dashboard' && (
              <LearnerDashboardView
                activeCareer={activeCareer}
                completionPct={unifiedCompletionPct}
                totalTopicsCount={totalApplicableCount}
                completedTopicsCount={completedApplicableCount}
                onOpenFlowchart={() => setActiveTab('flowchart')}
                onExploreRoadmaps={() => setActiveTab('careers')}
                enrolledCareers={careers.slice(0, 3)}
                onSelectCareer={handleSelectCareer}
                provenSkillIds={provenSkillIds}
              />
            )}

            {/* View 7: Free Course Catalog */}
            {activeTab === 'courses' && <FreeCourseCatalogView />}

            {/* View 8: Counselor Cockpit */}
            {activeTab === 'counselor' && <CounselorCockpit />}

            {/* View 9: Parent De-risking Dashboard */}
            {activeTab === 'parent' && <ParentDashboard career={activeCareer} />}
          </div>
        </main>
      </div>

      {/* Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-30 w-full h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 md:px-8 flex items-center justify-between text-xs select-none shadow-2xs">
        <div className="flex items-center space-x-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-600 font-medium text-xs hidden sm:inline">
            Learner: <strong className="text-slate-900">{studentName}</strong> (Grade {grade} • {stream}) • Acyclic DAG Status: 0 Loops
          </span>
        </div>

        {/* Quick Bottom Actions */}
        <div className="flex items-center space-x-2.5">
          {dagData?.next_best_skill && (
            <button
              onClick={() => {
                setActiveTab('flowchart');
                setSelectedNode(dagData.next_best_skill || null);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200/80 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-600" />
              <span>
                Next: {dagData.next_best_skill.label.slice(0, 24)}...
              </span>
            </button>
          )}

          <button
            onClick={() => setIsMentorOpen(!isMentorOpen)}
            className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-2xs transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-indigo-200" />
            <span>AI Mentor Persona</span>
          </button>
        </div>
      </footer>

      {/* Slide-out Topic Detail Drawer */}
      {selectedNode && (
        <ResourceDrawer
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onSkillStatusChanged={handleSkillStatusChanged}
          allNodes={dagData?.nodes || []}
          allEdges={dagData?.edges || []}
          onSelectRelatedNode={(relatedNodeId) => {
            const found = dagData?.nodes.find((n) => n.id === relatedNodeId);
            if (found) setSelectedNode(found);
          }}
          roadmapTitle={activeCareer.title}
        />
      )}

      {/* What-If Subject Switchboard Modal */}
      {isWhatIfOpen && (
        <WhatIfSwitchboard
          career={activeCareer}
          onClose={() => setIsWhatIfOpen(false)}
          currentActiveSubjects={activeSubjects}
          onApplySubjects={handleApplySubjects}
          allCareers={careers}
          onSelectCareer={handleSelectCareer}
        />
      )}

      {/* Student Curiosity Intake Assessment Modal */}
      {isIntakeOpen && (
        <CuriosityIntakeModal
          onClose={() => setIsIntakeOpen(false)}
          onSelectCareer={(id) => {
            handleSelectCareer(id);
            setIsIntakeOpen(false);
            setActiveTab('skillgap');
          }}
          allCareers={careers}
        />
      )}

      {/* AI Mentor Chat Sheet */}
      <MentorChatSheet
        career={activeCareer}
        activeSkillId={selectedNode?.id || dagData?.next_best_skill?.id}
        isOpen={isMentorOpen}
        onToggle={() => setIsMentorOpen(!isMentorOpen)}
      />
    </div>
  );
}
