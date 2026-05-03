export type ViewId = 'live' | 'logs' | 'config';

export type CountResult = 'OK' | 'MISSING' | 'EXCESS';
export type AppStatus = 'STOPPED' | 'COUNTING' | CountResult;

export interface Log {
  id: string;
  timestamp: string;
  setId: number;
  actualCount: number;
  expectedCount: number;
  result: CountResult;
}

export interface TrackedObject {
  id: string;
  x: number;
  y: number;
  size: number;
  counted: boolean;
}

export interface AppState {
  isRunning: boolean;
  currentCount: number;
  expectedCount: number;
  currentSetId: number;
  timeRemaining: number;
  status: AppStatus;
  logs: Log[];
}
