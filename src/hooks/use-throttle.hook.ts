import { useEffect, useRef, useState } from 'react';

export function useThrottle<T>(
  value: T,
  delay: number,
  withTrailling: boolean,
): T {
  const [throttled, setThrottled] = useState<T>(value);
  const lastUpdated = useRef<number>(0);
  const timeout = useRef<number | null>(null);

  useEffect(() => {
    const now = Date.now();
    const remaining = delay - (now - lastUpdated.current);

    if (remaining <= 0) {
      if (timeout.current) {
        clearTimeout(timeout.current);
        timeout.current = null;
      }
      lastUpdated.current = now;
      setThrottled(value);
    } else if (withTrailling) {
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => {
        lastUpdated.current = Date.now();
        timeout.current = null;
        setThrottled(value);
      }, remaining);
    }

    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, [value, delay, withTrailling]);

  return throttled;
}
