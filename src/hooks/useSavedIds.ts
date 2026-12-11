import { useCallback, useEffect, useRef, useState } from 'react';
import { loadSavedIds, storeSavedIds } from '../lib/savedStorage';

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const savedIdsRef = useRef<number[]>([]);

  useEffect(() => {
    loadSavedIds().then((ids) => {
      savedIdsRef.current = ids;
      setSavedIds(ids);
    });
  }, []);

  const toggleSaved = useCallback((id: number) => {
    const current = savedIdsRef.current;

    const next = current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id];

    savedIdsRef.current = next;
    setSavedIds(next);
    storeSavedIds(next);
  }, []);

  return { savedIds, toggleSaved };
}