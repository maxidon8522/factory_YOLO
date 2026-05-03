import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Database, Eye, LineChart, Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { Log } from '../types';

interface LogHistoryProps {
  logs: Log[];
}

function ResultPill({ result, actualCount, expectedCount }: Log) {
  const text =
    result === 'OK'
      ? 'OK'
      : result === 'MISSING'
        ? `MISSING (-${expectedCount - actualCount})`
        : `EXCESS (+${actualCount - expectedCount})`;

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 font-bold text-[10px] tracking-widest uppercase rounded-sm border',
        result === 'OK'
          ? 'border-outline-variant text-on-surface'
          : result === 'MISSING'
            ? 'bg-tertiary-container/20 text-tertiary border-tertiary/20'
            : 'bg-error-container/20 text-error border-error/20',
      )}
    >
      {text}
    </span>
  );
}

export function LogHistory({ logs }: LogHistoryProps) {
  const [filter, setFilter] = React.useState<'ALL' | 'OK' | 'NG'>('ALL');

  const filteredLogs = logs.filter((log) => {
    if (filter === 'ALL') return true;
    if (filter === 'OK') return log.result === 'OK';
    return log.result !== 'OK';
  });

  const totalSets = logs.length;
  const okSets = logs.filter((log) => log.result === 'OK').length;
  const ngSets = totalSets - okSets;
  const missingSets = logs.filter((log) => log.result === 'MISSING').length;
  const excessSets = logs.filter((log) => log.result === 'EXCESS').length;
  const ngRate = totalSets === 0 ? 0 : (ngSets / totalSets) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-8 max-w-[1400px] w-full mx-auto flex flex-col gap-6"
    >
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-surface">Logs</h2>
          <p className="text-on-surface-variant mt-1">All completed 5-second count sets are stored in memory.</p>
        </div>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
          <input
            type="text"
            disabled
            placeholder="IN-MEMORY LOGS"
            className="bg-surface-container-low border border-outline-variant text-cyan-400 placeholder-outline font-bold tracking-wider text-xs pl-10 pr-4 py-2 rounded focus:outline-none w-64 opacity-70"
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Total Sets</h3>
            <Database className="text-outline w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-on-surface">{totalSets}</div>
            <div className="text-on-surface-variant mt-1 text-sm">Current session</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/50"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">OK Sets</h3>
            <CheckCircle2 className="text-primary w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-primary">{okSets}</div>
            <div className="text-on-surface-variant mt-1 text-sm">Actual count equals 5</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-error/50"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">NG Sets</h3>
            <AlertTriangle className="text-error w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-error">{ngSets}</div>
            <div className="text-on-surface-variant mt-1 text-sm flex items-center gap-1 font-medium">
              <span className="text-tertiary">{missingSets} Missing</span>
              <span className="text-outline-variant">|</span>
              <span className="text-error">{excessSets} Excess</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bg-surface border border-outline-variant p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">NG Rate</h3>
            <LineChart className="text-tertiary w-5 h-5" />
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter text-tertiary">{ngRate.toFixed(1)}%</div>
            <div className="text-on-surface-variant mt-1 text-sm">NG Sets / Total Sets</div>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-outline-variant flex flex-col mt-2">
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-container flex justify-between items-center">
          <h3 className="font-bold tracking-widest text-xs uppercase text-on-surface">Inspection Log</h3>
          <div className="flex gap-2">
            {(['ALL', 'OK', 'NG'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={cn(
                  'px-3 py-1 font-bold text-xs tracking-widest transition-colors rounded-sm',
                  filter === item ? 'bg-surface-variant text-on-surface' : 'bg-transparent hover:bg-surface-variant text-on-surface-variant',
                )}
              >
                {item}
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
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Actual Count</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Expected Count</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 uppercase">Result</th>
                <th className="font-bold text-xs tracking-widest text-on-surface-variant py-4 px-6 text-right uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td className="py-10 px-6 text-on-surface-variant" colSpan={6}>
                    No logs match the current filter.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-outline-variant/30 hover:bg-surface-container transition-colors group relative">
                    <td className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-primary transition-colors"></td>
                    <td className="font-mono font-bold text-[14px] text-on-surface py-3 px-6">{log.timestamp}</td>
                    <td className="font-mono font-bold text-[14px] text-on-surface-variant py-3 px-6">SET-{String(log.setId).padStart(4, '0')}</td>
                    <td
                      className={cn(
                        'font-mono font-bold text-[14px] py-3 px-6 text-right',
                        log.result === 'MISSING' ? 'text-tertiary' : log.result === 'EXCESS' ? 'text-error' : 'text-on-surface',
                      )}
                    >
                      {log.actualCount}
                    </td>
                    <td className="font-mono font-bold text-[14px] text-on-surface py-3 px-6 text-right">{log.expectedCount}</td>
                    <td className="py-3 px-6">
                      <ResultPill {...log} />
                    </td>
                    <td className="py-3 px-6 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors p-1" aria-label={`Inspect set ${log.setId}`}>
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-outline-variant bg-surface flex justify-between items-center">
          <span className="text-on-surface-variant text-sm">Showing {filteredLogs.length} of {totalSets} logs</span>
          <span className="text-on-surface-variant text-sm">Persistence: In Memory Only</span>
        </div>
      </div>
    </motion.div>
  );
}
