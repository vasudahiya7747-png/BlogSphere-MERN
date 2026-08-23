import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useNotifications } from "../context/NotificationContext";

export default function NotificationBell() {
  const { unread } = useNotifications();
  return <Link to="/notifications" className="relative rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"><Bell size={20}/>{unread > 0 && <span className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-orange px-1 text-center text-[10px] text-white">{unread}</span>}</Link>;
}
