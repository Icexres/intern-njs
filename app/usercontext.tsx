"use client";

import { createContext, ReactNode } from "react";

interface User {
  name: string;
  role: string;
}

interface UserContextType {
  user: User;
}

export const UserContext = createContext<UserContextType | null>(null);

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const user: User = {
    name: "Alex",
    role: "Frontend Intern",
  };

  return (
    <UserContext.Provider value={{ user }}>
      {children}
    </UserContext.Provider>
  );
}
