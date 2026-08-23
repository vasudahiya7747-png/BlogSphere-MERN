import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";

export default function Dashboard(){
 const {user}=useAuth();const [stats,setStats]=useState(null);
 useEffect(()=>{api.get("/blogs/stats").then(r=>setStats(r.data))},[]);
 if(!stats)return <Loading/>;
 return <div className="container-page py-10 md:py-14"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><div className="text-xs uppercase tracking-widest text-orange">Author dashboard</div><h1 className="font-display text-5xl">Good to see you, {user.name.split(" ")[0]}.</h1><p className="mt-2 opacity-60">Track your stories and keep writing.</p></div><Link className="btn-primary" to="/editor">Write new</Link></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{Object.entries(stats).map(([k,v])=><div key={k} className="card p-5"><div className="text-xs uppercase tracking-widest opacity-50">{k}</div><div className="mt-2 font-display text-4xl">{v}</div></div>)}</div><div className="mt-8 grid gap-4 md:grid-cols-3"><Link className="card p-6 hover:border-orange" to="/my-blogs"><h2 className="font-display text-2xl">Manage stories</h2><p className="mt-2 text-sm opacity-60">Edit, publish and delete your posts.</p></Link><Link className="card p-6 hover:border-orange" to="/history"><h2 className="font-display text-2xl">Reading history</h2><p className="mt-2 text-sm opacity-60">Pick up where you left off.</p></Link><Link className="card p-6 hover:border-orange" to="/saved"><h2 className="font-display text-2xl">Saved</h2><p className="mt-2 text-sm opacity-60">Your bookmarked stories.</p></Link></div></div>
}
