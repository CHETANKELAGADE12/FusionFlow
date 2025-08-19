"use client";

import React, { createContext, useState, useMemo, type Dispatch, type SetStateAction } from 'react';
import type { User } from '@/lib/types';
import { users } from '@/lib/data';

interface UserContextType {
  user: User;
  setUser: Dispatch<SetStateAction<User>>;
  availableUsers: User[];
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(users[0]); // Default to the first user (Employee)
  const availableUsers = users;

  const value = useMemo(() => ({
    user,
    setUser,
    availableUsers
  }), [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
