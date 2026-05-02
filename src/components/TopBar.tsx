import React from 'react';
import { Bell, Settings, User } from 'lucide-react';

export function TopBar() {
  return (
    <header className="bg-slate-950 flex justify-between items-center h-16 px-8 w-full z-30 sticky top-0 border-b border-outline-variant shadow-none">
      <div className="flex items-center">
        <span className="text-xl font-black tracking-tighter text-cyan-500 md:hidden">CV Count Guard</span>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button className="text-slate-400 hover:bg-slate-900 hover:text-cyan-300 transition-colors duration-150 p-2 rounded-full flex items-center justify-center">
          <Bell className="w-5 h-5" />
        </button>
        <button className="text-slate-400 hover:bg-slate-900 hover:text-cyan-300 transition-colors duration-150 p-2 rounded-full flex items-center justify-center">
          <Settings className="w-5 h-5" />
        </button>
        <button className="text-slate-400 hover:bg-slate-900 hover:text-cyan-300 transition-colors duration-150 p-2 rounded-full flex items-center justify-center">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
