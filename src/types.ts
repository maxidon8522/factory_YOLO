export type ViewId = 'live' | 'logs' | 'config';

export interface LogEntry {
  id: string;
  timestamp: string;
  setId: string;
  expected: number;
  actual: number;
  result: 'OK' | 'MISSING' | 'EXCESS';
}
