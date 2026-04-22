import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string) {
  const [data, setData] = useState<T>();

  useEffect(() => {
    const res = JSON.parse(localStorage.getItem(key) || '');
    if (res.length) {
      setData(res);
    }
  }, [key]);

  const saveData = (newData: T) => {
    localStorage.setItem(key, JSON.stringify(newData));
    setData(newData);
  };

  return [data, saveData];
}
