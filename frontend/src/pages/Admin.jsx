import { useEffect, useState } from "react";
import api from "../services/api";
import Loading from "../components/Loading";

export default function Admin(){
 const [overview,setOverview]=useState(null);const [reports,setReports]=useState([]);
 async function load(){const [a,b]=await Promise.all([api.get("/admin/overview"),api.get("/admin/reports")]);setOverview(a.data);setReports(b.data);}
 useEffect(()=>{load()},[]);
 if(!overview)return <Loading/>;
 async function status(id,status){await api.patch(`/admin/reports/${id}`,{status});load();}
 async function moderate(id,status){await api.patch(`/admin/blogs/${id}`,{status});load();}
 return <div className="container-page py-10"><div className="text-xs uppercase tracking-widest text-orange">Administration</div><h1 className="font-display text-5xl">Moderation center</h1><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(overview).map(([k,v])=><div className="card p-5" key={k}><div className="text-xs uppercase opacity-50">{k}</div><div className="mt-2 font-display text-4xl">{v}</div></div>)}</div><div className="mt-10"><h2 className="font-display text-3xl">Reports</h2><div className="mt-5 space-y-3">{reports.map(r=><div key={r._id} className="card p-5"><div className="flex flex-col justify-between gap-4 md:flex-row"><div><h3 className="font-semibold">{r.blog?.title||"Deleted blog"}</h3><p className="mt-1 text-sm opacity-60">Reported by {r.reporter?.name}: {r.reason}</p><p className="mt-1 text-xs uppercase tracking-wider opacity-40">{r.status}</p></div><div className="flex flex-wrap gap-2">{r.status==="open"&&<><button className="btn-ghost" onClick={()=>status(r._id,"dismissed")}>Dismiss</button><button className="btn-primary" onClick={()=>status(r._id,"reviewed")}>Review</button>{r.blog&&<button className="btn-ghost text-red-500" onClick={()=>moderate(r.blog._id,"draft")}>Unpublish</button>}</>}</div></div></div>)}</div></div></div>
}
