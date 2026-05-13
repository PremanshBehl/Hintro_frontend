import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type UserId = 'u1' | 'u2';

interface UserContextType {
  userId: UserId;
  setUserId: (id: UserId) => void;
  toggleUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<UserId>('u2'); // Default to u2 (populated)

  const toggleUser = () => {
    setUserId((prev) => (prev === 'u1' ? 'u2' : 'u1'));
  };

  return (
    <UserContext.Provider value={{ userId, setUserId, toggleUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
