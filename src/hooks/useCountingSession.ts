import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, CountResult, TrackedObject } from '../types';

const WINDOW_SECONDS = 5;
const EXPECTED_COUNT = 5;
const LINE_Y = 50;
const TRAVEL_SECONDS = 2.1;
const RESULT_SEQUENCE = [5, 4, 6, 5];

interface SimObject extends TrackedObject {
  spawnAt: number;
}

const initialState: AppState = {
  isRunning: false,
  currentCount: 0,
  expectedCount: EXPECTED_COUNT,
  currentSetId: 1,
  timeRemaining: WINDOW_SECONDS,
  status: 'STOPPED',
  logs: [],
};

function getPlannedCount(setId: number) {
  return RESULT_SEQUENCE[(setId - 1) % RESULT_SEQUENCE.length];
}

function getResult(actualCount: number): CountResult {
  if (actualCount === EXPECTED_COUNT) return 'OK';
  return actualCount < EXPECTED_COUNT ? 'MISSING' : 'EXCESS';
}

function formatTimestamp(date = new Date()) {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function buildSpawnPlan(setId: number): SimObject[] {
  const count = getPlannedCount(setId);
  const gap = count > 1 ? 3.15 / (count - 1) : 0;

  return Array.from({ length: count }, (_, index) => ({
    id: `set-${setId}-part-${index + 1}`,
    spawnAt: 0.35 + index * gap,
    x: 16 + ((index * 17 + setId * 9) % 68),
    y: -14,
    size: 34 + ((index + setId) % 3) * 5,
    counted: false,
  }));
}

export function useCountingSession() {
  const [state, setState] = useState<AppState>(initialState);
  const [objects, setObjects] = useState<TrackedObject[]>([]);
  const elapsedRef = useRef(0);
  const setStartedAtRef = useRef<number | null>(null);
  const spawnPlanRef = useRef<SimObject[]>(buildSpawnPlan(1));
  const countedIdsRef = useRef(new Set<string>());
  const countRef = useRef(0);
  const stateRef = useRef(initialState);

  useEffect(() => {
    stateRef.current = state;
    countRef.current = state.currentCount;
  }, [state]);

  const start = useCallback(() => {
    setStartedAtRef.current = Date.now() - elapsedRef.current * 1000;
    setState((current) => ({
      ...current,
      isRunning: true,
      status: 'COUNTING',
    }));
  }, []);

  const stop = useCallback(() => {
    setState((current) => ({
      ...current,
      isRunning: false,
      status: 'STOPPED',
    }));
  }, []);

  const reset = useCallback(() => {
    elapsedRef.current = 0;
    setStartedAtRef.current = null;
    spawnPlanRef.current = buildSpawnPlan(1);
    countedIdsRef.current = new Set();
    countRef.current = 0;
    setObjects([]);
    setState(initialState);
  }, []);

  useEffect(() => {
    if (!state.isRunning) return undefined;

    if (setStartedAtRef.current === null) {
      setStartedAtRef.current = Date.now();
    }

    const timer = window.setInterval(() => {
      const startedAt = setStartedAtRef.current ?? Date.now();
      const elapsed = Math.max(0, (Date.now() - startedAt) / 1000);
      elapsedRef.current = elapsed;

      const visibleObjects = spawnPlanRef.current
        .filter((object) => elapsed >= object.spawnAt)
        .map((object) => {
          const progress = Math.min(1, (elapsed - object.spawnAt) / TRAVEL_SECONDS);
          const y = -14 + progress * 128;
          const counted = countedIdsRef.current.has(object.id);

          if (!counted && y >= LINE_Y) {
            countedIdsRef.current.add(object.id);
            countRef.current += 1;
            setState((current) => ({
              ...current,
              currentCount: countRef.current,
            }));
          }

          return {
            id: object.id,
            x: object.x,
            y,
            size: object.size,
            counted: countedIdsRef.current.has(object.id),
          };
        })
        .filter((object) => object.y < 114);

      setObjects(visibleObjects);

      if (elapsed >= WINDOW_SECONDS) {
        const completed = stateRef.current;
        const actualCount = countRef.current;
        const result = getResult(actualCount);
        const nextSetId = completed.currentSetId + 1;

        elapsedRef.current = 0;
        setStartedAtRef.current = Date.now();
        countedIdsRef.current = new Set();
        countRef.current = 0;
        spawnPlanRef.current = buildSpawnPlan(nextSetId);
        setObjects([]);

        setState((current) => ({
          ...current,
          currentCount: 0,
          currentSetId: nextSetId,
          timeRemaining: WINDOW_SECONDS,
          status: result,
          logs: [
            {
              id: `${completed.currentSetId}-${Date.now()}`,
              timestamp: formatTimestamp(),
              setId: completed.currentSetId,
              actualCount,
              expectedCount: EXPECTED_COUNT,
              result,
            },
            ...current.logs,
          ],
        }));

        window.setTimeout(() => {
          if (stateRef.current.isRunning) {
            setState((current) => ({ ...current, status: 'COUNTING' }));
          }
        }, 650);
      } else {
        setState((current) => ({
          ...current,
          timeRemaining: Math.max(0, WINDOW_SECONDS - elapsed),
        }));
      }
    }, 50);

    return () => window.clearInterval(timer);
  }, [state.isRunning]);

  const plannedCount = useMemo(() => getPlannedCount(state.currentSetId), [state.currentSetId]);

  return {
    state,
    objects,
    plannedCount,
    start,
    stop,
    reset,
  };
}
