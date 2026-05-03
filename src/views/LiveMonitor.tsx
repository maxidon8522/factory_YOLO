import React from 'react';
import { AlertTriangle, ArrowRight, PlayCircle, RotateCcw, StopCircle, Video } from 'lucide-react';
import { motion } from 'motion/react';
import { AppState, AppStatus, CountResult, Log, TrackedObject } from '../types';
import { cn } from '../lib/utils';

interface LiveMonitorProps {
  session: {
    state: AppState;
    objects: TrackedObject[];
    plannedCount: number;
    start: () => void;
    stop: () => void;
    reset: () => void;
  };
  onViewLogs: () => void;
}

function StatusBadge({ status }: { status: AppStatus | CountResult }) {
  const tone =
    status === 'OK'
      ? 'border-primary/50 text-primary'
      : status === 'MISSING'
        ? 'border-tertiary/50 text-tertiary'
        : status === 'EXCESS'
          ? 'border-error/50 text-error'
          : status === 'COUNTING'
            ? 'border-primary/50 text-primary'
            : 'border-outline-variant text-on-surface-variant';

  return (
    <div className={cn('border bg-surface-container px-2 py-1 font-bold text-[10px] uppercase tracking-widest', tone)}>
      {status}
    </div>
  );
}

function AlertBanner({ status, latestLog }: { status: AppStatus; latestLog?: Log }) {
  if (status === 'STOPPED') {
    return (
      <div className="border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface-variant">
        Monitoring is stopped. Press Start to begin the in-memory CV count demo.
      </div>
    );
  }

  if (status === 'COUNTING') {
    return (
      <div className="border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary">
        Counting active. Parts are counted only when crossing the virtual line.
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center gap-3 border px-4 py-3 text-sm font-medium',
        status === 'OK'
          ? 'border-primary/40 bg-primary/10 text-primary'
          : status === 'MISSING'
            ? 'border-tertiary/40 bg-tertiary/10 text-tertiary'
            : 'border-error/40 bg-error/10 text-error',
      )}
    >
      <AlertTriangle className="h-5 w-5" />
      Set {latestLog?.setId ?? '-'} result: {status}
      {latestLog ? ` (${latestLog.actualCount} / ${latestLog.expectedCount})` : null}
    </div>
  );
}

function CameraPanel({ objects, isRunning }: { objects: TrackedObject[]; isRunning: boolean }) {
  return (
    <div className="col-span-12 xl:col-span-8 bg-surface-variant border border-outline-variant flex flex-col shadow-sm">
      <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
        <h3 className="font-bold text-xs text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
          <span className={cn('w-2 h-2 rounded-full', isRunning ? 'bg-error animate-pulse' : 'bg-outline')}></span>
          Camera Preview Mock
        </h3>
        <Video className="text-outline w-5 h-5" />
      </div>
      <div className="p-4 relative bg-surface-container-lowest flex-1 min-h-[430px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
          alt="Factory conveyor preview"
          className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-luminosity grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-8 top-1/2 h-24 -translate-y-1/2 border-y border-outline-variant/40 bg-black/20"></div>
        <div className="absolute top-1/2 left-0 w-full border-t-2 border-primary border-dashed z-20 shadow-[0_0_8px_rgba(76,215,246,0.5)]">
          <div className="absolute -top-3 right-4 bg-background border border-primary text-primary font-bold text-[10px] px-2 py-0.5 uppercase tracking-wider">
            Virtual Count Line
          </div>
        </div>

        {objects.map((object) => (
          <div
            key={object.id}
            className={cn(
              'absolute z-30 rounded-sm border-2 transition-colors duration-150',
              object.counted
                ? 'border-primary bg-primary/30 shadow-[0_0_14px_rgba(76,215,246,0.45)]'
                : 'border-tertiary bg-tertiary/25',
            )}
            style={{
              left: `${object.x}%`,
              top: `${object.y}%`,
              width: object.size,
              height: object.size,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span className="absolute -top-5 left-0 bg-background/90 text-primary font-mono text-[10px] px-1 border border-primary/50">
              {object.id.split('-').slice(-2).join('-')}
            </span>
          </div>
        ))}

        {!isRunning && objects.length === 0 ? (
          <div className="relative z-10 border border-outline-variant bg-background/80 px-5 py-3 text-sm font-bold uppercase tracking-widest text-on-surface-variant">
            Preview paused
          </div>
        ) : null}
      </div>
    </div>
  );
}

function MetricsCard({ state, plannedCount }: { state: AppState; plannedCount: number }) {
  const progress = Math.min(1, state.currentCount / state.expectedCount);
  const dashOffset = 289 - 289 * progress;

  return (
    <div className="bg-surface-variant border border-outline-variant flex flex-col flex-1">
      <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
        <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Current Set Progress</h3>
        <StatusBadge status={state.status} />
      </div>
      <div className="p-6 flex flex-col items-center justify-center flex-1 relative">
        <div className="w-48 h-48 rounded-full border-8 border-surface-container flex items-center justify-center relative shadow-inner">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              className="stroke-primary transition-all duration-300"
              cx="50"
              cy="50"
              fill="none"
              r="46"
              strokeDasharray="289"
              strokeDashoffset={dashOffset}
              strokeLinecap="butt"
              strokeWidth="8"
            ></circle>
          </svg>
          <div className="text-center z-10 flex flex-col items-center">
            <span className="text-5xl font-bold tracking-tighter text-on-surface leading-none block">{state.currentCount}</span>
            <div className="w-8 h-[2px] bg-outline-variant my-2"></div>
            <span className="font-mono text-lg font-bold text-on-surface-variant block">{state.expectedCount}</span>
          </div>
        </div>

        <div className="mt-8 w-full grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-bold tracking-widest text-[10px] text-outline uppercase mb-1">Target</p>
            <p className="font-mono font-bold text-[16px] text-on-surface">5 Units</p>
          </div>
          <div>
            <p className="font-bold tracking-widest text-[10px] text-outline uppercase mb-1">Demo Plan</p>
            <p className="font-mono font-bold text-[16px] text-primary">{plannedCount} Units</p>
          </div>
          <div>
            <p className="font-bold tracking-widest text-[10px] text-outline uppercase mb-1">Window</p>
            <p className="font-mono font-bold text-[16px] text-on-surface">{state.timeRemaining.toFixed(1)}s</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LatestLogs({ logs, onViewLogs }: { logs: Log[]; onViewLogs: () => void }) {
  const latestLogs = logs.slice(0, 5);

  return (
    <div className="col-span-12 bg-surface-variant border border-outline-variant flex flex-col mt-2">
      <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low">
        <h3 className="font-bold text-xs tracking-widest text-on-surface-variant uppercase">Latest Verification Logs</h3>
        <button
          onClick={onViewLogs}
          className="text-primary hover:text-primary-fixed font-bold text-[10px] uppercase tracking-widest flex items-center gap-1 transition-colors"
        >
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
            {latestLogs.length === 0 ? (
              <tr>
                <td className="px-6 py-8 text-on-surface-variant" colSpan={4}>
                  No completed sets yet.
                </td>
              </tr>
            ) : (
              latestLogs.map((log) => (
                <tr key={log.id} className="group hover:bg-surface-container transition-colors border-l-2 border-transparent hover:border-primary">
                  <td className="px-6 py-4 border-b border-outline-variant/10 text-on-surface-variant">{log.timestamp}</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">SET-{String(log.setId).padStart(4, '0')}</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">{log.actualCount} / {log.expectedCount}</td>
                  <td className="px-6 py-4 border-b border-outline-variant/10">
                    <StatusBadge status={log.result} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function LiveMonitor({ session, onViewLogs }: LiveMonitorProps) {
  const { state, objects, plannedCount, start, stop, reset } = session;
  const latestLog = state.logs[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="p-8 max-w-[1400px] w-full mx-auto"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-on-surface">CV Count Guard Dashboard</h2>
          <p className="text-on-surface-variant mt-1">5-second set validation with virtual line crossing.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={reset}
            className="bg-transparent border border-outline-variant text-on-surface font-bold text-xs py-2 px-6 uppercase tracking-widest hover:bg-surface-variant transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-[18px] h-[18px]" />
            Reset
          </button>
          <button
            onClick={state.isRunning ? stop : start}
            className={cn(
              'font-bold text-xs py-2 px-6 uppercase tracking-widest transition-colors flex items-center gap-2',
              state.isRunning
                ? 'bg-error text-on-error hover:bg-error/80'
                : 'bg-primary text-on-primary hover:bg-primary-fixed',
            )}
          >
            {state.isRunning ? <StopCircle className="w-[18px] h-[18px]" /> : <PlayCircle className="w-[18px] h-[18px]" />}
            {state.isRunning ? 'Stop' : 'Start'}
          </button>
        </div>
      </div>

      <div className="mb-6">
        <AlertBanner status={state.status} latestLog={latestLog} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <CameraPanel objects={objects} isRunning={state.isRunning} />

        <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
          <MetricsCard state={state} plannedCount={plannedCount} />

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-surface-variant border border-outline-variant p-4 flex flex-col justify-between">
              <h3 className="font-bold text-[10px] tracking-widest text-on-surface-variant uppercase mb-2">Current Set ID</h3>
              <p className="font-mono font-bold text-[20px] text-on-surface truncate">SET-{String(state.currentSetId).padStart(4, '0')}</p>
            </div>
            <div className="bg-surface-variant border border-outline-variant p-4 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute bottom-0 left-0 h-1 bg-primary transition-all duration-100 ease-linear"
                style={{ width: `${(state.timeRemaining / 5) * 100}%` }}
              ></div>
              <h3 className="font-bold text-[10px] tracking-widest text-on-surface-variant uppercase mb-2">Window Remaining</h3>
              <div className="flex items-baseline gap-1">
                <p className="font-mono font-bold text-[20px] text-on-surface">{state.timeRemaining.toFixed(1)}</p>
                <span className="font-bold tracking-widest text-[10px] text-outline">SEC</span>
              </div>
            </div>
          </div>
        </div>

        <LatestLogs logs={state.logs} onViewLogs={onViewLogs} />
      </div>
    </motion.div>
  );
}
