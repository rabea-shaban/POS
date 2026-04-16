import { createContext, useEffect, useState } from "react";
import API from "../api/axios";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const authContext = createContext<AuthContextType>(
  {} as AuthContextType,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const register = async (name: string, email: string, password: string) => {
    const response = await API.post("/auth/register", {
      name,
      email,
      password,
    });
    setUser(response.data.user);
  };

  const login = async (email: string, password: string) => {
    const response = await API.post("/auth/login", { email, password });
    setUser(response.data.user);
  };

  const logout = async () => {
    await API.post("/auth/logout");
    setUser(null);
  };

  return (
    <authContext.Provider
      value={{ user, setUser, loading, setLoading, register, login, logout }}
    >
      {children}
    </authContext.Provider>
  );
};
