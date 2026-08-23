import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function AppLayout() {
  return <div className="min-h-screen">
    <Navbar/>
    <main><Outlet/></main>
    <footer className="mt-20 border-t border-black/10 dark:border-white/10">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div><div className="font-display text-2xl font-bold">Blog<span className="text-orange">Sphere</span>.</div><p className="mt-2 max-w-sm text-sm opacity-60">A premium editorial space for thoughtful stories, ideas and voices.</p></div>
        <div><h4 className="font-semibold">Explore</h4><div className="mt-3 grid gap-2 text-sm opacity-70"><Link to="/">Home</Link><Link to="/history">Reading history</Link><Link to="/saved">Saved stories</Link></div></div>
        <div><h4 className="font-semibold">For writers</h4><div className="mt-3 grid gap-2 text-sm opacity-70"><Link to="/editor">Write</Link><Link to="/dashboard">Dashboard</Link></div></div>
      </div>
      <div className="container-page border-t border-black/10 py-5 text-xs opacity-50 dark:border-white/10">© {new Date().getFullYear()} Full-Stack Blog Application. Built with React, Express & MongoDB.</div>
    </footer>
  </div>;
}
