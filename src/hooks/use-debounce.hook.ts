import { useEffect, useState } from 'react';

// export function useDebounce<T>(value: T, delay: number): T {
//   const [debounceValue, setDebounceValue] = useState<T>(value);

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setDebounceValue(value);
//     }, delay);

//     return () => {
//       clearTimeout(timeoutId);
//     };
//   }, [value, delay]);

//   return debounceValue;
// }

export function useDebouncedCallback<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number,
): (...args: Parameters<T>) => void {
  const timerRef = useRef<number | null>(null);
  const callbackRef = useRef<T>(callback);

  // Keep the ref in sync with the latest callback
  // so stale closures are never an issue
  callbackRef.current = callback;

  return useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current) clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay],
  );
}
