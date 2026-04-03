import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from "axios";

export type UserRole = 'customer' | 'admin' | 'artisan' | 'consultant';

export interface User {
  id: string;
  email: string;
  phone: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (input: string, password: string, role: UserRole) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

interface SignupData {
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API = "http://localhost:5001/api/users";

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // 🔥 LOGIN (EMAIL OR PHONE)
  const login = async (input: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      const res = await axios.post(`${API}/login`, {
        email: input, // backend detects phone/email
        password
      });

      if (res.data === "Login Successful") {

        const loggedUser: User = {
          id: Date.now().toString(),
          email: input.includes("@") ? input : "",
          phone: /^\d{10}$/.test(input) ? input : "",
          role
        };

        setUser(loggedUser);
        localStorage.setItem("user", JSON.stringify(loggedUser));

        return true;
      }

      return false;

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      return false;
    }
  };

  // 🔥 SIGNUP
  const signup = async (data: SignupData): Promise<boolean> => {
    try {
      const res = await axios.post(`${API}/register`, {
        email: data.email,
        phone: data.phone,
        password: data.password
      });

      return res.status === 200;

    } catch (err) {
      console.error("SIGNUP ERROR:", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside provider");
  return ctx;
}