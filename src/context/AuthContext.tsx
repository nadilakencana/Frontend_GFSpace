"use client";

import { User } from "@/lib/data";
import { useRouter } from "next/navigation";
import React, { createContext, useState, ReactNode, useEffect } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';


// Data pengguna lokal untuk pengujian
const localUsers: User[] = [
  { id: '1', name: 'Siti Aisyah', email: 'siti.aisyah@example.com', password: 'password123', avatarUrl: findImage('user-avatar-5') },
  { id: '2', name: 'Alex Johnson', email: 'alex.j@example.com', password: 'password123', avatarUrl: findImage('user-avatar-1') },
];

type SignupData = Omit<User, 'id' | 'avatarUrl'>;

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  signup: (data: SignupData) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(localUsers);
  const router = useRouter();

  useEffect(() => {
    // Verifikasi pengguna dari localStorage
    const storedUsers = localStorage.getItem("ruangku_users");
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      localStorage.setItem("ruangku_users", JSON.stringify(localUsers));
    }

    const storedUser = localStorage.getItem("ruangku_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    // Simpan data pengguna ke localStorage setiap kali berubah
    localStorage.setItem("ruangku_users", JSON.stringify(users));
  }, [users]);

  const login = (email: string, password: string): boolean => {
    // Login tiruan menggunakan data pengguna lokal
    const userToLogin = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    
    if (userToLogin) {
      setUser(userToLogin);
      localStorage.setItem("ruangku_user", JSON.stringify(userToLogin));
      router.push("/profile");
      return true;
    }
    return false;
  };

  const signup = (data: SignupData): boolean => {
    const existingUser = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
    if (existingUser) {
        return false; // User already exists
    }

    const newUser: User = {
        id: String(users.length + 1),
        ...data,
        avatarUrl: findImage('user-avatar-4') || 'https://picsum.photos/seed/10/400/400'
    };

    setUsers(prevUsers => [...prevUsers, newUser]);
    console.log("New user added, current users:", [...users, newUser]);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ruangku_user");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
