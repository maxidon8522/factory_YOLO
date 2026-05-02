import React from 'react';
import { Video, History, Sliders, Activity, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { ViewId } from '../types';

interface SidebarProps {
  currentView: ViewId;
  onViewChange: (view: ViewId) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'live', label: 'Live Monitor', icon: Video },
    { id: 'logs', label: 'Log History', icon: History },
    { id: 'config', label: 'System Config', icon: Sliders },
  ] as const;

  const footerItems = [
    { label: 'System Health', icon: Activity },
    { label: 'Support', icon: HelpCircle },
  ];

  return (
    <aside className="hidden md:flex bg-slate-900 border-r border-slate-800 w-[260px] flex-col h-screen fixed left-0 top-0 z-40">
      {/* Header */}
      <div className="px-6 py-8 border-b border-slate-800">
        <h1 className="text-cyan-400 font-inter text-xl font-bold tracking-tight">CV Count Guard</h1>
        <p className="text-slate-500 font-inter text-xs font-bold uppercase tracking-wider mt-2">Station 04 - Sector B</p>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "flex items-center px-4 py-3 font-inter text-sm font-medium transition-all duration-200 ease-in-out border-l-4 w-full text-left",
                isActive
                  ? "bg-slate-800 text-cyan-400 border-cyan-500"
                  : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-slate-100"
              )}
            >
              <item.icon className="mr-3 w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer Nav */}
      <div className="border-t border-slate-800 py-4 flex flex-col gap-1">
        {footerItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center px-4 py-3 text-slate-400 font-inter text-sm font-medium hover:bg-slate-800 hover:text-slate-100 transition-all duration-200 ease-in-out border-l-4 border-transparent w-full text-left"
          >
            <item.icon className="mr-3 w-5 h-5" />
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
