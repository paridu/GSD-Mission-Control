
import React from 'react';
import { AgentType } from '../types';

interface AgentStatusProps {
  type: AgentType;
  active?: boolean;
}

const AgentStatus: React.FC<AgentStatusProps> = ({ type, active }) => {
  const getIcon = () => {
    switch (type) {
      case AgentType.ARCHITECT: return 'fa-drafting-compass';
      case AgentType.BUILDER: return 'fa-code';
      case AgentType.JANITOR: return 'fa-broom';
      case AgentType.DOCUMENTER: return 'fa-book';
    }
  };

  const getColor = () => {
    switch (type) {
      case AgentType.ARCHITECT: return 'bg-purple-600';
      case AgentType.BUILDER: return 'bg-blue-600';
      case AgentType.JANITOR: return 'bg-amber-600';
      case AgentType.DOCUMENTER: return 'bg-emerald-600';
    }
  };

  return (
    <div className="relative group">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-xl transition-all duration-300 ${getColor()} ${active ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-110 z-10' : 'opacity-60 scale-90'}`}>
        <i className={`fas ${getIcon()} text-white text-xs`}></i>
      </div>
      
      {/* Active pulse */}
      {active && (
        <div className="absolute inset-0 rounded-full animate-ping opacity-40 bg-white"></div>
      )}

      {/* Tooltip */}
      <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-20 pointer-events-none border border-slate-700">
        {type} {active ? '(WORKING)' : '(IDLE)'}
      </div>
    </div>
  );
};

export default AgentStatus;
