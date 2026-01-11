
import React from 'react';

interface SidebarProps {
  activeTab: 'dashboard' | 'roadmap' | 'terminal';
  setActiveTab: (tab: 'dashboard' | 'roadmap' | 'terminal') => void;
  projectActive: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, projectActive }) => {
  const navItems = [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'roadmap', icon: 'fa-route', label: 'Roadmap' },
    { id: 'terminal', icon: 'fa-terminal', label: 'Mission Log' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <i className="fas fa-bolt text-white text-xl"></i>
          </div>
          <span className="text-xl font-bold tracking-tighter">GSD.CORE</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              disabled={!projectActive && item.id !== 'dashboard'}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? 'bg-cyan-600/10 text-cyan-400 border border-cyan-600/20 shadow-inner shadow-cyan-500/5'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              } ${!projectActive && item.id !== 'dashboard' ? 'opacity-30 cursor-not-allowed' : ''}`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-6">
        <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Context Health</h4>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[85%]" />
          </div>
          <p className="text-[10px] text-emerald-500 mt-2 font-mono">OPTIMIZED (85.2%)</p>
        </div>

        <div className="flex items-center space-x-3 p-2">
          <img src="https://picsum.photos/seed/user/100" className="w-8 h-8 rounded-full border border-slate-700" alt="User" />
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">Lead Engineer</p>
            <p className="text-[10px] text-slate-500">Autonomous Mode</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
