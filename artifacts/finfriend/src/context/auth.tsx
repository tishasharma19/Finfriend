import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  name: string;
  username: string;
  email: string;
  level: "Beginner" | "Independent" | "Confident" | "Investor";
  xp: number;
  streak: number;
  finCoins: number;
  badges: string[];
  completedModules: string[];
  onboarded: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (data: { name: string; username: string; email: string; password: string }) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  completeModule: (moduleId: string) => void;
  addXP: (amount: number) => void;
  addFinCoins: (amount: number) => void;
  addBadge: (badge: string) => void;
  setOnboarded: (level: User["level"]) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEFAULT_USER: User = {
  name: "Sarah Johnson",
  username: "sarahj",
  email: "sarah@example.com",
  level: "Beginner",
  xp: 120,
  streak: 5,
  finCoins: 350,
  badges: ["First Budget", "On Fire"],
  completedModules: [],
  onboarded: true,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem("finfriend_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("finfriend_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("finfriend_user");
    }
  }, [user]);

  const login = (email: string, _password: string) => {
    const stored = localStorage.getItem("finfriend_user");
    if (stored) {
      const u = JSON.parse(stored);
      if (u.email === email) {
        setUser(u);
        return true;
      }
    }
    setUser({ ...DEFAULT_USER, email });
    return true;
  };

  const signup = (data: { name: string; username: string; email: string; password: string }) => {
    const newUser: User = {
      name: data.name,
      username: data.username,
      email: data.email,
      level: "Beginner",
      xp: 0,
      streak: 0,
      finCoins: 100,
      badges: [],
      completedModules: [],
      onboarded: false,
    };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  const updateUser = (updates: Partial<User>) => {
    setUser((u) => (u ? { ...u, ...updates } : u));
  };

  const completeModule = (moduleId: string) => {
    setUser((u) => {
      if (!u) return u;
      if (u.completedModules.includes(moduleId)) return u;
      return {
        ...u,
        completedModules: [...u.completedModules, moduleId],
        xp: u.xp + 50,
        finCoins: u.finCoins + 25,
      };
    });
  };

  const addXP = (amount: number) => setUser((u) => (u ? { ...u, xp: u.xp + amount } : u));
  const addFinCoins = (amount: number) => setUser((u) => (u ? { ...u, finCoins: u.finCoins + amount } : u));
  const addBadge = (badge: string) => setUser((u) => (u && !u.badges.includes(badge) ? { ...u, badges: [...u.badges, badge] } : u));
  const setOnboarded = (level: User["level"]) => setUser((u) => (u ? { ...u, level, onboarded: true } : u));

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser, completeModule, addXP, addFinCoins, addBadge, setOnboarded }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
