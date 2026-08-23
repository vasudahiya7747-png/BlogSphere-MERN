import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);
export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  useEffect(() => {
    if (user) api.get("/notifications").then(r => setNotifications(r.data)).catch(() => {});
    else setNotifications([]);
  }, [user]);
  const unread = notifications.filter(n => !n.read).length;
  async function readAll() { await api.post("/notifications/read-all"); setNotifications(n => n.map(x => ({ ...x, read: true }))); }
  return <NotificationContext.Provider value={{ notifications, unread, readAll, setNotifications }}>{children}</NotificationContext.Provider>;
}
export const useNotifications = () => useContext(NotificationContext);
