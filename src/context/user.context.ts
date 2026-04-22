import { createContext } from 'react';

export const UserContext = createContext<{
  userId: number;
  setUserId?: (userId: number) => void;
}>({
  userId: 1,
});
