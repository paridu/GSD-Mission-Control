
import React, { useRef, useEffect } from 'react';
import { LogEntry, Commit, AgentType } from '../types';

interface TerminalProps {
  logs: LogEntry[];
  commits: Commit[];
}

const Terminal: React.FC<TerminalProps> = ({ logs, commits }) => {
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getTypeColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'success': return 'text-emerald-400';
      case 'error': return 'text-rose-400';
      case 'warning': return 'text-amber-400';
      default: return 'text-cyan-400';
    }
  };

  const getSenderColor = (sender: AgentType | 'SYSTEM') => {
    if (sender === 'SYSTEM') return 'text-slate-500';
    switch (sender) {
      case AgentType.ARCHITECT: return 'text-purple-400';
      case AgentType.BUILDER: return 'text-blue-400';
      case AgentType.JANITOR: return 'text-amber-400';
      case AgentType.DOCUMENTER: return 'text-emerald-400';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-4 animate-in fade-in duration-500">
      <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl p-6 font-mono text-sm overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
            </div>
            <span className="text-slate-500 text-xs ml-4 uppercase tracking-widest">gsd-kernel-v1.0.4 — Mission Log</span>
          </div>
          <div className="text-[10px] text-slate-600">CONNECTED: STABLE</div>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {logs.length === 0 ? (
            <div className="text-slate-700 italic">Awaiting telemetry data...</div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex space-x-3 group hover:bg-slate-900/50 p-1 rounded transition-colors">
                <span className="text-slate-700 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span className={`font-bold shrink-0 ${getSenderColor(log.sender)}`}>{log.sender}:</span>
                <span className={`${getTypeColor(log.type)} break-words leading-relaxed`}>{log.message}</span>
              </div>
            ))
          )}
          <div ref={logEndRef} />
        </div>
      </div>
    </div>
  );
};

export default Terminal;
