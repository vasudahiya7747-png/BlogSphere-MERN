import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Plus, Trash2, Pencil, CheckCircle2, Clock3 } from "lucide-react";
import api from "../services/api";
import BlogCard from "../components/BlogCard";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";

export default function MyBlogs(){
 const [blogs,setBlogs]=useState(null);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState("");
 async function load(){
   try { setError(""); const r=await api.get("/blogs/mine"); setBlogs(Array.isArray(r.data)?r.data:[]); }
   catch(e){ console.error(e); setError(e?.response?.data?.message||"Unable to load your stories."); setBlogs([]); }
 }
 useEffect(()=>{load()},[]);
 async function remove(id){
   if(!confirm("Delete this story permanently?"))return;
   try { setBusy(id); await api.delete(`/blogs/${id}`); await load(); }
   catch(e){ alert(e?.response?.data?.message||"Unable to delete this story."); }
   finally { setBusy(""); }
 }
 if(!blogs)return <Loading label="Loading your stories..."/>;
 const published=blogs.filter(b=>b.status==="published").length;
 const drafts=blogs.filter(b=>b.status!=="published").length;
 return <div className="container-page py-10 md:py-14">
   <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
     <div><div className="text-xs uppercase tracking-[.25em] text-orange">Your writing</div><h1 className="font-display text-5xl">My stories</h1><p className="mt-2 max-w-xl text-sm opacity-60">Create, edit and manage every story from one place.</p></div>
     <Link className="btn-primary" to="/editor"><Plus size={17}/> New story</Link>
   </div>
   <div className="mt-8 grid gap-3 sm:grid-cols-3">
     <div className="card p-5"><div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50"><FileText size={14}/> Total</div><div className="mt-2 font-display text-3xl">{blogs.length}</div></div>
     <div className="card p-5"><div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50"><CheckCircle2 size={14}/> Published</div><div className="mt-2 font-display text-3xl">{published}</div></div>
     <div className="card p-5"><div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50"><Clock3 size={14}/> Drafts</div><div className="mt-2 font-display text-3xl">{drafts}</div></div>
   </div>
   {error&&<div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600">{error} <button className="ml-2 font-semibold underline" onClick={load}>Retry</button></div>}
   {!blogs.length&&!error?<div className="mt-8"><EmptyState title="Your story shelf is empty" text="Write your first story and start building your voice."/><div className="mt-4 text-center"><Link className="btn-primary" to="/editor">Start writing</Link></div></div>:<div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogs.map(b=><div key={b._id}><BlogCard blog={b}/><div className="mt-2 flex gap-2">{(b.status!=="published"||b.slug)&&<Link className="btn-ghost flex-1" to={`/editor?id=${b._id}`}><Pencil size={15}/> Edit</Link>}<button disabled={busy===b._id} className="btn-ghost text-red-500 disabled:opacity-50" onClick={()=>remove(b._id)}><Trash2 size={15}/>{busy===b._id?"Deleting...":"Delete"}</button></div></div>)}</div>}
 </div>
}
