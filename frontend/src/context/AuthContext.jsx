import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("full-stack-blog-application_user") || "null"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("full_stack_blog_token");
    if (!token) return setLoading(false);
    api.get("/auth/me").then(r => {
      setUser(r.data.user);
      localStorage.setItem("full-stack-blog-application_user", JSON.stringify(r.data.user));
    }).catch(() => logout()).finally(() => setLoading(false));
  }, []);

  function login(data) {
    localStorage.setItem("full_stack_blog_token", data.token);
    localStorage.setItem("full-stack-blog-application_user", JSON.stringify(data.user));
    setUser(data.user);
  }
  function logout() {
    localStorage.removeItem("full_stack_blog_token");
    localStorage.removeItem("full-stack-blog-application_user");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
