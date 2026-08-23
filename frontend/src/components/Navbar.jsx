import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";
import Avatar from "./Avatar";

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  function submit(e) { e.preventDefault(); navigate(`/?q=${encodeURIComponent(q)}`); setOpen(false); }
  return <header className="sticky top-0 z-50 border-b border-black/10 bg-cream/90 backdrop-blur dark:border-white/10 dark:bg-[#181614]/90">
    <div className="container-page flex h-16 items-center justify-between gap-4">
      <Link to="/" className="font-display text-2xl font-bold tracking-tight">Blog<span className="text-orange">Sphere</span>.</Link>
      <form onSubmit={submit} className="hidden max-w-md flex-1 md:flex"><div className="relative w-full"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50"/><input className="input rounded-full py-2 pl-10" value={q} onChange={e => setQ(e.target.value)} placeholder="Search stories, topics, tags..."/></div></form>
      <div className="hidden items-center gap-2 md:flex"><NavLink to="/" className="btn-ghost">Explore</NavLink>{user && <NavLink to="/editor" className="btn-primary">Write</NavLink>}{user && <NotificationBell/>}<button onClick={toggle} className="rounded-full p-2">{dark ? <Sun size={20}/> : <Moon size={20}/>}</button>{user ? <button onClick={logout}><Avatar user={user} size="sm"/></button> : <Link className="btn-ghost" to="/login">Login</Link>}</div>
      <button className="md:hidden" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="container-page border-t border-black/10 py-4 md:hidden dark:border-white/10">
      <form onSubmit={submit} className="mb-3 flex gap-2"><input className="input" value={q} onChange={e => setQ(e.target.value)} placeholder="Search..."/><button className="btn-primary"><Search size={18}/></button></form>
      <div className="grid gap-2">{user ? <><Link to="/editor" className="btn-primary" onClick={()=>setOpen(false)}>Write a story</Link><Link to="/dashboard" className="btn-ghost" onClick={()=>setOpen(false)}>Dashboard</Link><Link to="/notifications" className="btn-ghost" onClick={()=>setOpen(false)}>Notifications</Link><button className="btn-ghost" onClick={logout}>Logout</button></> : <Link to="/login" className="btn-ghost">Login</Link>}</div>
    </div>}
  </header>;
}
