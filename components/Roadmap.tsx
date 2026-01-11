
import React from 'react';
import { Task, AgentType } from '../types';

interface RoadmapProps {
  tasks: Task[];
  onTaskClick: (taskId: string) => void;
}

const Roadmap: React.FC<RoadmapProps> = ({ tasks, onTaskClick }) => {
  const phases = Array.from(new Set(tasks.map(t => t.phase)));

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-md">
        <h2 className="text-2xl font-bold mb-8">System Roadmap</h2>
        
        <div className="relative">
          {/* Vertical line connecting phases */}
          <div className="absolute left-[20px] top-4 bottom-4 w-1 bg-slate-800 rounded-full" />

          <div className="space-y-12">
            {phases.map((phase, idx) => (
              <div key={idx} className="relative z-10 pl-12">
                {/* Phase indicator circle */}
                <div className="absolute left-[-2px] top-1 w-11 h-11 rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center shadow-lg">
                  <span className="text-cyan-400 font-bold text-xs">{idx + 1}</span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">{phase}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tasks.filter(t => t.phase === phase).map((task) => (
                      <div 
                        key={task.id}
                        onClick={() => task.status !== 'completed' && onTaskClick(task.id)}
                        className={`p-5 rounded-2xl border bg-slate-950 transition-all cursor-pointer shadow-lg ${
                          task.status === 'completed'
                          ? 'border-emerald-500/20 bg-emerald-500/5'
                          : task.status === 'in-progress'
                          ? 'border-cyan-500 ring-2 ring-cyan-500/20 animate-pulse'
                          : 'border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter ${getAgentBg(task.agentType)}`}>
                            {task.agentType}
                          </span>
                          {task.status === 'completed' && <i className="fas fa-check-circle text-emerald-500"></i>}
                        </div>
                        <h4 className="text-sm font-bold mb-2 leading-tight">{task.title}</h4>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">{task.description}</p>
                        <div className="flex items-center justify-between">
                           <div className="w-full bg-slate-900 h-1 rounded-full mr-4">
                              <div className={`h-full rounded-full ${task.status === 'completed' ? 'bg-emerald-500' : 'bg-cyan-500'}`} style={{ width: `${task.progress}%` }} />
                           </div>
                           <span className="text-[10px] font-mono text-slate-500">{task.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const getAgentBg = (type: AgentType) => {
  switch (type) {
    case AgentType.ARCHITECT: return 'bg-purple-900/40 text-purple-400 border border-purple-500/30';
    case AgentType.BUILDER: return 'bg-blue-900/40 text-blue-400 border border-blue-500/30';
    case AgentType.JANITOR: return 'bg-amber-900/40 text-amber-400 border border-amber-500/30';
    case AgentType.DOCUMENTER: return 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/30';
  }
};

export default Roadmap;
