import React from 'react';
import { motion } from 'motion/react';
import { Download, Database, CheckCircle2, AlertTriangle, LineChart, Eye, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { LogEntry } from '../types';

const LOG_DATA: LogEntry[] = [
  { id: '1', timestamp: '14:02:45.120', setId: 'SET-9042', expected: 5, actual: 4, result: 'MISSING' },
  { id: '2', timestamp: '14:02:40.055', setId: 'SET-9041', expected: 5, actual: 5, result: 'OK' },
  { id: '3', timestamp: '14:02:36.882', setId: 'SET-9040', expected: 5, actual: 6, result: 'EXCESS' },
  { id: '4', timestamp: '14:02:30.110', setId: 'SET-9039', expected: 5, actual: 5, result: 'OK' },
  { id: '5', timestamp: '14:02:25.405', setId: 'SET-9038', expected: 5, actual: 5, result: 'OK' },
];

export function LogHistory() {
  const [filter, setFilter] = React.useState<'ALL' | 'OK' | 'NG'>('ALL');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-8 max-w-[1400px] w-full mx-auto flex flex-col gap-6"
    >
      {/* Page Header */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-surface">Log History</h2>
          <p className="text-on-surface-variant mt-1">Review historical count data and anomalies.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
            <input 
              type="text" 
              placeholder="SEARCH LOGS..." 
              className="bg-surface-container-low border border-outline-variant text-cyan-400 placeholder-outline font-bold tracking-wider text-xs pl-10 pr-4 py-2 rounded focus:outline-none focus:border-cyan-500 w-64"
            />
          </div>
          <button className="border border-outline-variant hover:border-primary text-on-surface hover:text-primary px-4 py-2 font-bold tracking-widest text-xs uppercase transition-colors flex items-center gap-2 bg-surface">
            <Download className="w-4 h-4" />
            Export Logs
          </button>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Total Sets</h3>
            <Database className="text-outline w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-on-surface">1,452</div>
            <div className="text-on-surface-variant mt-1 text-sm">Last 24 Hours</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/50"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">OK Sets</h3>
            <CheckCircle2 className="text-primary w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-primary">1,380</div>
            <div className="text-on-surface-variant mt-1 text-sm">Perfect match to target</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-error/50"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">NG Sets</h3>
            <AlertTriangle className="text-error w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-error">72</div>
            <div className="text-on-surface-variant mt-1 text-sm flex items-center gap-1 font-medium">
              <span className="text-tertiary">41 Missing</span> <span className="text-outline-variant">|</span> <span className="text-error">31 Excess</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">NG Rate</h3>
            <LineChart className="text-tertiary w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-tertiary">4.9%</div>
            <div className="text-on-surface-variant mt-1 text-sm">+0.2% from yesterday</div>
          </div>
        </div>
      </div>

      {/* Detailed Log Table */}
      <div className="bg-surface border border-outline-variant flex flex-col mt-2">
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-container flex justify-between items-center">
          <h3 className="font-bold tracking-widest text-xs uppercase text-on-surface">Inspection Log</h3>
          <div className="flex gap-2">
            {(['ALL', 'OK', 'NG'] as const).map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3 py-1 font-bold text-xs tracking-widest transition-colors rounded-sm",
                  filter === f ? "bg-surface-variant text-on-surface" : "bg-transparent hover:bg-surface-variant text-on-surface-variant"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface">
              <tr className="border-b border-outline-variant">
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 uppercase">Timestamp</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 uppercase">Set ID</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Expected</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Actual</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 uppercase">Result</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {LOG_DATA.map((log, i) => (
                <tr key={log.id} className="border-b border-outline-variant/30 hover:bg-surface-container transition-colors group relative">
                  <td className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-primary transition-colors"></td>
                  <td className="font-mono font-bold text-[14px] text-on-surface py-3 px-6">{log.timestamp}</td>
                  <td className="font-mono font-bold text-[14px] text-on-surface-variant py-3 px-6">{log.setId}</td>
                  <td className="font-mono font-bold text-[14px] text-on-surface py-3 px-6 text-right">{log.expected}</td>
                  <td className={cn(
                    "font-mono font-bold text-[14px] py-3 px-6 text-right",
                    log.result === 'MISSING' ? 'text-tertiary' : log.result === 'EXCESS' ? 'text-error' : 'text-on-surface'
                  )}>
                    {log.actual}
                  </td>
                  <td className="py-3 px-6">
                    {log.result === 'OK' ? (
                      <span className="inline-flex items-center px-2 py-1 font-bold text-[10px] tracking-widest uppercase rounded-sm border border-outline-variant text-on-surface">
                        OK
                      </span>
                    ) : log.result === 'MISSING' ? (
                      <span className="inline-flex items-center px-2 py-1 font-bold text-[10px] tracking-widest uppercase rounded-sm bg-tertiary-container/20 text-tertiary border border-tertiary/20">
                        MISSING (-{log.expected - log.actual})
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 font-bold text-[10px] tracking-widest uppercase rounded-sm bg-error-container/20 text-error border border-error/20">
                        EXCESS (+{log.actual - log.expected})
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-3 border-t border-outline-variant bg-surface flex justify-between items-center">
          <span className="text-on-surface-variant text-sm">Showing 1-5 of 1,452 logs</span>
          <div className="flex gap-1">
            <button className="p-1 text-on-surface-variant hover:text-primary border border-transparent hover:border-outline-variant rounded-sm transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-1 text-on-surface-variant hover:text-primary border border-transparent hover:border-outline-variant rounded-sm transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
