
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AgentType, GSDPhase, Task, Commit, LogEntry, ProjectState } from './types';
import { generateProjectRoadmap, getAgentResponse } from './services/geminiService';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Terminal from './components/Terminal';
import Roadmap from './components/Roadmap';
import AgentStatus from './components/AgentStatus';

const App: React.FC = () => {
  const [project, setProject] = useState<ProjectState | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'roadmap' | 'terminal'>('dashboard');
  const [currentGoalInput, setCurrentGoalInput] = useState('');

  const addLog = useCallback((message: string, sender: AgentType | 'SYSTEM', type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      sender,
      message,
      type
    };
    setProject(prev => prev ? { ...prev, logs: [newLog, ...prev.logs].slice(0, 100) } : null);
  }, []);

  const addCommit = useCallback((message: string, author: AgentType) => {
    const newCommit: Commit = {
      id: Math.random().toString(36).substr(2, 9),
      hash: Math.random().toString(16).substr(2, 7),
      message,
      author,
      timestamp: new Date()
    };
    setProject(prev => prev ? { ...prev, commits: [newCommit, ...prev.commits] } : null);
  }, []);

  const startGSDWorkflow = async () => {
    if (!currentGoalInput.trim()) return;
    
    setIsInitializing(true);
    try {
      const initialTasks = await generateProjectRoadmap(currentGoalInput);
      const newProject: ProjectState = {
        id: 'gsd-' + Date.now(),
        name: 'Project ' + currentGoalInput.slice(0, 15) + '...',
        goal: currentGoalInput,
        activePhase: GSDPhase.DATA_COLLECTION,
        tasks: initialTasks,
        commits: [],
        logs: [],
        contextOptimized: false
      };
      setProject(newProject);
      addLog(`Initializing GSD workflow for: "${currentGoalInput}"`, 'SYSTEM', 'success');
      addLog(`Architect generated ${initialTasks.length} tasks.`, AgentType.ARCHITECT, 'info');
      addCommit("Project initialized with Architect roadmap", AgentType.ARCHITECT);
    } catch (error) {
      console.error(error);
      addLog("Failed to initialize project roadmap.", 'SYSTEM', 'error');
    } finally {
      setIsInitializing(false);
    }
  };

  const handleTaskStep = async (taskId: string) => {
    if (!project) return;
    const task = project.tasks.find(t => t.id === taskId);
    if (!task || task.status === 'completed') return;

    // Update status to in-progress
    setProject(prev => {
      if (!prev) return null;
      return {
        ...prev,
        tasks: prev.tasks.map(t => t.id === taskId ? { ...t, status: 'in-progress' } : t)
      };
    });

    addLog(`Agent ${task.agentType} started working on: ${task.title}`, task.agentType, 'info');

    try {
      const response = await getAgentResponse(task.agentType, task, project.goal);
      addLog(response.slice(0, 200) + '...', task.agentType, 'success');
      
      // Mark as completed and update progress
      setProject(prev => {
        if (!prev) return null;
        const newTasks = prev.tasks.map(t => t.id === taskId ? { ...t, status: 'completed', progress: 100 } : t);
        return { ...prev, tasks: newTasks };
      });

      addCommit(`Completed task: ${task.title}`, task.agentType);
      addLog(`Task "${task.title}" marked as COMPLETED.`, 'SYSTEM', 'success');
    } catch (error) {
      addLog(`Task "${task.title}" failed execution.`, 'SYSTEM', 'error');
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} projectActive={!!project} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              GSD Mission Control
            </h1>
            {project && (
              <div className="flex items-center space-x-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 uppercase tracking-wider">
                  {project.id}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-cyan-400 font-medium">{project.activePhase}</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex -space-x-2">
              <AgentStatus type={AgentType.ARCHITECT} active={project?.tasks.some(t => t.agentType === AgentType.ARCHITECT && t.status === 'in-progress')} />
              <AgentStatus type={AgentType.BUILDER} active={project?.tasks.some(t => t.agentType === AgentType.BUILDER && t.status === 'in-progress')} />
              <AgentStatus type={AgentType.JANITOR} active={project?.tasks.some(t => t.agentType === AgentType.JANITOR && t.status === 'in-progress')} />
              <AgentStatus type={AgentType.DOCUMENTER} active={project?.tasks.some(t => t.agentType === AgentType.DOCUMENTER && t.status === 'in-progress')} />
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="flex-1 overflow-auto p-6">
          {!project ? (
            <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-500">
              <div className="text-center space-y-4 max-w-2xl">
                <i className="fas fa-rocket text-6xl text-cyan-500 mb-4 animate-bounce"></i>
                <h2 className="text-4xl font-extrabold tracking-tight">Ready to Get Shit Done?</h2>
                <p className="text-slate-400 text-lg">
                  Initialize your next project with the GSD meta-prompting workflow.
                  One goal, four specialized agents, infinite progress.
                </p>
              </div>
              <div className="w-full max-w-xl bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-2xl">
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-300">Project Goal</label>
                  <textarea
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all h-32 resize-none"
                    placeholder="e.g. Build a decentralized task manager with React and Firebase..."
                    value={currentGoalInput}
                    onChange={(e) => setCurrentGoalInput(e.target.value)}
                  />
                  <button
                    onClick={startGSDWorkflow}
                    disabled={isInitializing || !currentGoalInput.trim()}
                    className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-cyan-900/20 transition-all flex items-center justify-center space-x-2"
                  >
                    {isInitializing ? (
                      <><i className="fas fa-spinner fa-spin"></i><span>Architect Thinking...</span></>
                    ) : (
                      <><i className="fas fa-play"></i><span>Initialize GSD Workflow</span></>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full space-y-6">
              {activeTab === 'dashboard' && <Dashboard project={project} onTaskClick={handleTaskStep} />}
              {activeTab === 'roadmap' && <Roadmap tasks={project.tasks} onTaskClick={handleTaskStep} />}
              {activeTab === 'terminal' && <Terminal logs={project.logs} commits={project.commits} />}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
