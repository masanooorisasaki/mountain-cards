import { useState, useCallback, useEffect } from 'react';
import type { ClimbRecord } from '../types';

const STORAGE_KEY = 'mountain-cards-records';

function loadRecords(): ClimbRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveRecords(records: ClimbRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function useClimbRecords() {
  const [records, setRecords] = useState<ClimbRecord[]>(loadRecords);

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  const addRecord = useCallback((mountainId: string, date: string, memo: string): ClimbRecord => {
    const newRecord: ClimbRecord = {
      id: crypto.randomUUID(),
      mountainId,
      date,
      memo,
      createdAt: new Date().toISOString(),
    };
    setRecords((prev) => [newRecord, ...prev]);
    return newRecord;
  }, []);

  const deleteRecord = useCallback((id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const getRecordsForMountain = useCallback(
    (mountainId: string) => records.filter((r) => r.mountainId === mountainId),
    [records]
  );

  const isClimbed = useCallback(
    (mountainId: string) => records.some((r) => r.mountainId === mountainId),
    [records]
  );

  const getFirstClimbDate = useCallback(
    (mountainId: string): string | null => {
      const mountainRecords = records
        .filter((r) => r.mountainId === mountainId)
        .sort((a, b) => a.date.localeCompare(b.date));
      return mountainRecords.length > 0 ? mountainRecords[0].date : null;
    },
    [records]
  );

  const getClimbedMountainIds = useCallback((): Set<string> => {
    return new Set(records.map((r) => r.mountainId));
  }, [records]);

  return {
    records,
    addRecord,
    deleteRecord,
    getRecordsForMountain,
    isClimbed,
    getFirstClimbDate,
    getClimbedMountainIds,
  };
}
