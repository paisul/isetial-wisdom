import React, { createContext, useContext, useMemo, useState } from "react";
import { User } from "@/types";
import { login as loginRequest } from "@/services/authService";
import { setAuthToken } from "@/services/api";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      async login(email, password) {
        setLoading(true);
        try {
          const { user: loggedInUser, token } = await loginRequest(email, password);
          setAuthToken(token);
          setUser(loggedInUser);
        } finally {
          setLoading(false);
        }
      },
      logout() {
        setAuthToken(null);
        setUser(null);
      },
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
