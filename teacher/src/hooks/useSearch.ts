import {useState, useEffect, useMemo, useRef} from 'react';

export function useSearch<T>(
  items: T[],
  searchFn: (item: T, query: string) => boolean,
  delay: number = 300,
) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [query, delay]);

  const results = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      return items;
    }
    return items.filter(item => searchFn(item, trimmed));
  }, [items, debouncedQuery, searchFn]);

  return {query, setQuery, results};
}
