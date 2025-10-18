"use client";

import { User } from "@/lib/data";
import { useRouter } from "next/navigation";
import React, { createContext, useState, ReactNode, useEffect } from "react";

// Data pengguna lokal untuk pengujian
const localUsers: User[] = [
  { id: '1', name: 'Siti Aisyah', email: 'siti.aisyah@example.com', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8fHwxNzYwNzMyMjUzfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: '2', name: 'Alex Johnson', email: 'alex.j@example.com', avatarUrl: 'https://images.unsplash.com/photo-1590086782792-42dd2350140d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjA3MzA4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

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
    // Verifikasi pengguna dari localStorage
    const storedUser = localStorage.getItem("ruangku_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // Login tiruan menggunakan data pengguna lokal
    const userToLogin = localUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (userToLogin) {
      setUser(userToLogin);
      localStorage.setItem("ruangku_user", JSON.stringify(userToLogin));
      router.push("/profile");
    } else {
        // Jika Anda ingin menangani login yang gagal, Anda dapat melakukannya di sini.
        // Misalnya, dengan menampilkan pesan kesalahan.
        // Saat ini, tidak ada yang terjadi jika email tidak cocok.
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
