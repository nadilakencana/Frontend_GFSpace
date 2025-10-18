"use client";

import { User, users } from "@/lib/data";
import { useRouter } from "next/navigation";
import React, { createContext, useState, ReactNode, useEffect } from "react";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // In a real app, you'd verify a token from localStorage/cookies here
    const storedUser = localStorage.getItem("ruangku_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // This is a mock login. In a real app, you'd call your auth API.
    // We'll just find a user by email from our mock data.
    // Let's use the first user as the one who can log in.
    const userToLogin = users[0];
    if (userToLogin) {
      setUser(userToLogin);
      localStorage.setItem("ruangku_user", JSON.stringify(userToLogin));
      router.push("/profile");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ruangku_user");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
