
import React from 'react';
import { ProjectState, Task, AgentType } from '../types';

interface DashboardProps {
  project: ProjectState;
  onTaskClick: (taskId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ project, onTaskClick }) => {
  const completedTasks = project.tasks.filter(t => t.status === 'completed').length;
  const progressPercent = Math.round((completedTasks / project.tasks.length) * 100) || 0;

  const getAgentIcon = (type: AgentType) => {
    switch (type) {
      case AgentType.ARCHITECT: return 'fa-drafting-compass';
      case AgentType.BUILDER: return 'fa-code';
      case AgentType.JANITOR: return 'fa-broom';
      case AgentType.DOCUMENTER: return 'fa-book';
    }
  };

  const getAgentColor = (type: AgentType) => {
    switch (type) {
      case AgentType.ARCHITECT: return 'text-purple-400';
      case AgentType.BUILDER: return 'text-blue-400';
      case AgentType.JANITOR: return 'text-amber-400';
      case AgentType.DOCUMENTER: return 'text-emerald-400';
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Stats row */}
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Overall Progress" value={`${progressPercent}%`} icon="fa-chart-line" color="cyan" />
        <StatCard title="Active Agents" value="4" icon="fa-robot" color="purple" />
        <StatCard title="Commits" value={project.commits.length.toString()} icon="fa-code-branch" color="emerald" />
        <StatCard title="Tasks Left" value={(project.tasks.length - completedTasks).toString()} icon="fa-tasks" color="amber" />
      </div>

      {/* Main Stats and Progress */}
      <div className="col-span-12 lg:col-span-8 space-y-6">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Active Mission: {project.name}</h3>
            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20">
              LIVE WORKFLOW
            </span>
          </div>
          <div className="space-y-4">
            <p className="text-slate-400 text-sm leading-relaxed">
              Goal: <span className="text-slate-200 italic">"{project.goal}"</span>
            </p>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-cyan-600 to-blue-500 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Task List / Queue */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-xl overflow-hidden">
          <h3 className="text-lg font-bold mb-6 flex items-center space-x-2">
            <i className="fas fa-list-ul text-slate-500"></i>
            <span>Task Queue</span>
          </h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {project.tasks.map((task) => (
              <div 
                key={task.id}
                onClick={() => task.status !== 'completed' && onTaskClick(task.id)}
                className={`group flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  task.status === 'completed' 
                  ? 'bg-slate-950/50 border-slate-800/50 opacity-60' 
                  : task.status === 'in-progress'
                  ? 'bg-cyan-900/10 border-cyan-500/50'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 ${getAgentColor(task.agentType)}`}>
                    <i className={`fas ${getAgentIcon(task.agentType)}`}></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{task.title}</h4>
                    <p className="text-xs text-slate-500">{task.agentType} • {task.phase}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {task.status === 'in-progress' ? (
                    <div className="flex items-center space-x-2 text-cyan-400 text-xs font-mono">
                      <i className="fas fa-circle-notch fa-spin"></i>
                      <span>WORKING</span>
                    </div>
                  ) : task.status === 'completed' ? (
                    <i className="fas fa-check-circle text-emerald-500 text-lg"></i>
                  ) : (
                    <button className="opacity-0 group-hover:opacity-100 px-3 py-1 bg-cyan-600 text-white text-[10px] font-bold rounded uppercase tracking-wider transition-all">
                      Deploy Agent
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Stats */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-xl h-full flex flex-col">
          <h3 className="text-lg font-bold mb-6">Recent Deployments</h3>
          <div className="flex-1 space-y-4">
            {project.commits.length === 0 ? (
              <div className="text-center py-10 space-y-3 opacity-30">
                <i className="fas fa-code-branch text-4xl"></i>
                <p className="text-xs">No commits generated yet.</p>
              </div>
            ) : (
              project.commits.slice(0, 5).map((commit) => (
                <div key={commit.id} className="flex space-x-3 border-l-2 border-slate-800 pl-4 pb-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase">{commit.hash}</span>
                      <span className="text-[10px] text-slate-500">{new Date(commit.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-sm font-medium leading-tight">{commit.message}</p>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Authored by {commit.author}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <button className="mt-6 w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all border border-slate-700">
            View All History
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: string; color: string }> = ({ title, value, icon, color }) => {
  const colorMap: Record<string, string> = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    amber: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl flex items-center space-x-4 shadow-lg backdrop-blur-sm">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${colorMap[color]}`}>
        <i className={`fas ${icon} text-lg`}></i>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default Dashboard;
