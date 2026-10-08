"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  checkNPM: async () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setUser(json.data);
          localStorage.setItem("spp_user", JSON.stringify(json.data));
          return json.data;
        }
      } else {
        // Check local storage fallback
        const local = localStorage.getItem("spp_user");
        if (local) {
          try {
            const parsed = JSON.parse(local);
            setUser(parsed);
            return parsed;
          } catch (e) {}
        }
        setUser(null);
      }
    } catch (e) {
      // Local fallback
      const local = localStorage.getItem("spp_user");
      if (local) {
        try {
          setUser(JSON.parse(local));
        } catch (err) {}
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const checkNPM = async (npm) => {
    const res = await fetch("/api/auth/check-npm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ npm }),
    });
    return res.json();
  };

  const login = async (identifier, password) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
    const data = await res.json();
    if (data.success && data.data) {
      setUser(data.data);
      localStorage.setItem("spp_user", JSON.stringify(data.data));
    }
    return data;
  };

  const register = async (npm, email, password) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ npm, email, password }),
    });
    const data = await res.json();
    return data;
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {}
    setUser(null);
    localStorage.removeItem("spp_user");
    router.push("/auth/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        checkNPM,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
