import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { LiveMonitor } from './views/LiveMonitor';
import { LogHistory } from './views/LogHistory';
import { SystemConfig } from './views/SystemConfig';
import { ViewId } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('live');

  return (
    <div className="flex bg-background h-screen overflow-hidden selection:bg-primary/30 selection:text-primary">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 flex flex-col md:ml-[260px] relative h-full">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentView === 'live' && <LiveMonitor key="live" />}
            {currentView === 'logs' && <LogHistory key="logs" />}
            {currentView === 'config' && <SystemConfig key="config" />}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
