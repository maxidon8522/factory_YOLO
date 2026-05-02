import React from 'react';
import { RotateCcw, StopCircle, Video, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function LiveMonitor() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-8 max-w-[1400px] w-full mx-auto"
    >
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-surface">Live Monitoring Dashboard</h2>
          <p className="text-on-surface-variant mt-1">Real-time object detection and count validation.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-transparent border border-outline-variant text-on-surface font-bold text-xs py-2 px-6 uppercase tracking-widest hover:bg-surface-variant transition-colors flex items-center gap-2">
            <RotateCcw className="w-[18px] h-[18px]" />
            Reset
          </button>
          <button className="bg-primary text-on-primary font-bold text-xs py-2 px-6 uppercase tracking-widest hover:bg-primary-fixed transition-colors flex items-center gap-2">
            <StopCircle className="w-[18px] h-[18px]" fill="currentColor" className="text-on-primary w-[18px] h-[18px]" />
            Stop Monitoring
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Live Camera Feed */}
        <div className="col-span-12 xl:col-span-8 bg-surface-variant border border-outline-variant flex flex-col shadow-sm">
          <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
            <h3 className="font-bold text-xs text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
              Live Camera Feed
            </h3>
            <Video className="text-outline w-5 h-5" />
          </div>
          <div className="p-4 relative bg-surface-container-lowest flex-1 min-h-[400px] flex items-center justify-center overflow-hidden">
            {/* Camera Feed Image */}
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
              alt="Live camera feed" 
              className="w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay: Virtual Count Line */}
            <div className="absolute top-1/2 left-0 w-full border-t-2 border-primary border-dashed z-10 shadow-[0_0_8px_rgba(76,215,246,0.5)]">
              <div className="absolute -top-3 right-4 bg-background border border-primary text-primary font-bold text-[10px] px-2 py-0.5 uppercase tracking-wider">
                Count Line Alpha
              </div>
            </div>
            
            {/* Overlay: Bounding Boxes */}
            <div className="absolute border-2 border-primary bg-primary/10 z-20 flex flex-col justify-end p-1" style={{ top: '25%', left: '35%', width: '15%', height: '20%' }}>
              <span className="bg-background/80 text-primary font-mono text-[10px] self-start px-1 border border-primary/50 tracking-wider font-bold">ID:902</span>
            </div>
            <div className="absolute border-2 border-primary bg-primary/10 z-20 flex flex-col justify-end p-1" style={{ top: '45%', left: '60%', width: '14%', height: '18%' }}>
              <span className="bg-background/80 text-primary font-mono text-[10px] self-start px-1 border border-primary/50 tracking-wider font-bold">ID:903</span>
            </div>
          </div>
        </div>

        {/* Metrics Column */}
        <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
          {/* Main Count Card */}
          <div className="bg-surface-variant border border-outline-variant flex flex-col flex-1">
            <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
              <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Current Set Progress</h3>
              <div className="border border-primary text-primary font-bold text-[10px] px-2 py-1 uppercase tracking-widest shadow-[0_0_4px_rgba(76,215,246,0.2)]">
                Counting
              </div>
            </div>
            <div className="p-6 flex flex-col items-center justify-center flex-1 relative">
              {/* Circular Gauge Metaphor */}
              <div className="w-48 h-48 rounded-full border-8 border-surface-container flex items-center justify-center relative shadow-inner">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle className="stroke-primary" cx="50" cy="50" fill="none" r="46" strokeDasharray="289" strokeDashoffset="115" strokeLinecap="butt" strokeWidth="8"></circle>
                </svg>
                <div className="text-center z-10 flex flex-col items-center">
                  <span className="text-5xl font-bold tracking-tighter text-on-surface leading-none block">3</span>
                  <div className="w-8 h-[2px] bg-outline-variant my-2"></div>
                  <span className="font-mono text-lg font-bold text-on-surface-variant block">5</span>
                </div>
              </div>
              
              <div className="mt-8 w-full flex justify-between items-center text-center px-4">
                <div>
                  <p className="font-bold tracking-widest text-[10px] text-outline uppercase mb-1">Target</p>
                  <p className="font-mono font-bold text-[16px] text-on-surface">5 Units</p>
                </div>
                <div className="h-8 w-px bg-outline-variant/50"></div>
                <div>
                  <p className="font-bold tracking-widest text-[10px] text-outline uppercase mb-1">Accuracy</p>
                  <p className="font-mono font-bold text-[16px] text-primary">100%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Metrics Row */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-surface-variant border border-outline-variant p-4 flex flex-col justify-between">
              <h3 className="font-bold text-[10px] tracking-widest text-on-surface-variant uppercase mb-2">Current Set ID</h3>
              <p className="font-mono font-bold text-[20px] text-on-surface truncate">#A99-4B</p>
            </div>
            <div className="bg-surface-variant border border-outline-variant p-4 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute bottom-0 left-0 h-1 bg-primary w-[40%] transition-all duration-1000 ease-linear"></div>
              <h3 className="font-bold text-[10px] tracking-widest text-on-surface-variant uppercase mb-2">Window Remaining</h3>
              <div className="flex items-baseline gap-1">
                <p className="font-mono font-bold text-[20px] text-on-surface">5.2</p>
                <span className="font-bold tracking-widest text-[10px] text-outline">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Logs */}
        <div className="col-span-12 bg-surface-variant border border-outline-variant flex flex-col mt-2">
          <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Latest Verification Logs</h3>
            <button className="text-primary hover:text-primary-fixed-dim font-bold text-[10px] uppercase tracking-widest flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr>
                  <th className="px-6 py-3 border-b border-outline-variant/30 font-bold text-[10px] text-outline uppercase tracking-widest">Timestamp</th>
                  <th className="px-6 py-3 border-b border-outline-variant/30 font-bold text-[10px] text-outline uppercase tracking-widest">Set ID</th>
                  <th className="px-6 py-3 border-b border-outline-variant/30 font-bold text-[10px] text-outline uppercase tracking-widest">Actual / Expected</th>
                  <th className="px-6 py-3 border-b border-outline-variant/30 font-bold text-[10px] text-outline uppercase tracking-widest">Result</th>
                </tr>
              </thead>
              <tbody className="font-mono text-[14px] text-on-surface">
                <tr className="group hover:bg-surface-container transition-colors border-l-2 border-transparent hover:border-primary">
                  <td className="px-6 py-4 border-b border-outline-variant/10 text-on-surface-variant">14:02:45.330</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">#A99-4A</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">5 / 5</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">
                    <div className="inline-flex items-center gap-2 bg-surface-container px-2 py-1 border border-outline-variant/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      <span className="font-bold tracking-widest text-[10px] uppercase text-primary">Matched</span>
                    </div>
                  </td>
                </tr>
                <tr className="group hover:bg-surface-container transition-colors border-l-2 border-transparent hover:border-tertiary-container bg-error-container/5">
                  <td className="px-6 py-4 border-b border-outline-variant/10 text-on-surface-variant">14:01:38.882</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">#A99-48</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10 text-tertiary-container">4 / 5</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">
                    <div className="inline-flex items-center gap-2 bg-surface-container px-2 py-1 border border-tertiary-container/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container"></span>
                      <span className="font-bold tracking-widest text-[10px] uppercase text-tertiary-container">Missing</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
