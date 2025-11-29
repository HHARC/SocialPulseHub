// todo: remove mock functionality - replace with real authentication
import { useState, useEffect, useCallback } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  currency: string;
  timezone: string;
  createdAt: string;
}

const AUTH_KEY = "socialpulsehub_auth";
const USER_KEY = "socialpulsehub_user";

function getStoredUser(): User | null {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function getStoredAuth(): boolean {
  return localStorage.getItem(AUTH_KEY) === "true";
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(getStoredUser);
  const [isAuthenticated, setIsAuthenticated] = useState(getStoredAuth);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = getStoredUser();
    const storedAuth = getStoredAuth();
    if (storedUser && storedAuth) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    
    const mockUser: User = {
      id: "user_1",
      name: email.split("@")[0],
      email,
      balance: 25.00,
      currency: "USD",
      timezone: "America/New_York",
      createdAt: new Date().toISOString(),
    };
    
    localStorage.setItem(AUTH_KEY, "true");
    localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
    setIsAuthenticated(true);
    setIsLoading(false);
    return mockUser;
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    
    const mockUser: User = {
      id: "user_" + Date.now(),
      name,
      email,
      balance: 0,
      currency: "USD",
      timezone: "America/New_York",
      createdAt: new Date().toISOString(),
    };
    
    localStorage.setItem(AUTH_KEY, "true");
    localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
    setIsAuthenticated(true);
    setIsLoading(false);
    return mockUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    localStorage.setItem(USER_KEY, JSON.stringify(updated));
    setUser(updated);
  }, [user]);

  const addBalance = useCallback((amount: number) => {
    if (!user) return;
    updateUser({ balance: user.balance + amount });
  }, [user, updateUser]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
    addBalance,
  };
}
