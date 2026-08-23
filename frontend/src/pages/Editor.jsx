import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Bold, Heading2, Image, Italic, Link as LinkIcon, List, Quote, Underline } from "lucide-react";
import api from "../services/api";

export default function Editor(){
 const [params]=useSearchParams();const id=params.get("id");const nav=useNavigate();const editor=useRef();const [form,setForm]=useState({title:"",excerpt:"",coverImage:"",category:"General",tags:"",status:"draft"});const [saved,setSaved]=useState(false);const [error,setError]=useState("");const [loading,setLoading]=useState(!!id);const [saving,setSaving]=useState(false);
 useEffect(()=>{
   if(!id){ setLoading(false); return; }
   api.get(`/blogs/${id}/edit`).then(r=>{
     const b=r.data.blog;
     setForm({title:b.title,excerpt:b.excerpt||"",coverImage:b.coverImage||"",category:b.category,tags:(b.tags||[]).join(", "),status:b.status});
     requestAnimationFrame(()=>{ if(editor.current) editor.current.innerHTML=b.content||""; });
   }).catch(e=>setError(e?.response?.data?.message||"Unable to open this story for editing.")).finally(()=>setLoading(false));
 },[id]);
 function cmd(c,v=null){editor.current?.focus();document.execCommand(c,false,v);}
 async function submit(status=form.status){
   const content=(editor.current?.innerHTML||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").trim();
   if(!form.title.trim()) return setError("Please add a headline before saving.");
   if(!content) return setError("Please write some content before saving.");
   setSaving(true); setError("");
   try {
     const payload={...form,title:form.title.trim(),excerpt:form.excerpt.trim(),status,tags:form.tags.split(",").map(x=>x.trim()).filter(Boolean),content:editor.current?.innerHTML||""};
     const r=id?await api.put(`/blogs/${id}`,payload):await api.post("/blogs",payload);
     setSaved(true); setTimeout(()=>setSaved(false),1800);
     if(status==="published") nav(`/blog/${r.data.slug}`);
     else if(!id) nav(`/editor?id=${r.data._id}`);
   } catch(e) { setError(e?.response?.data?.message||"Unable to save this story. Please try again."); }
   finally { setSaving(false); }
 }
 if(loading) return <div className="container-page max-w-5xl py-12"><div className="card p-10"><div className="h-6 w-48 animate-pulse rounded bg-black/10 dark:bg-white/10"/><div className="mt-6 h-20 w-full animate-pulse rounded bg-black/10 dark:bg-white/10"/><div className="mt-6 h-80 w-full animate-pulse rounded bg-black/10 dark:bg-white/10"/></div></div>;
 return <div className="container-page max-w-5xl py-8 md:py-12">
  <div className="mb-7 flex items-center justify-between gap-3"><div><div className="text-xs uppercase tracking-[.25em] text-orange">Writer studio</div><h1 className="font-display text-4xl">{id?"Edit story":"Write a story"}</h1></div><div className="flex gap-2"><button disabled={saving} className="btn-ghost disabled:opacity-50" onClick={()=>submit("draft")}>{saving?"Saving...":"Save draft"}</button><button disabled={saving} className="btn-primary disabled:opacity-50" onClick={()=>submit("published")}>{saving?"Publishing...":"Publish"}</button></div></div>
  {saved&&<div className="mb-4 rounded-xl bg-green-500/10 p-3 text-sm text-green-700">Saved successfully.</div>}
  {error&&<div className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-600">{error}</div>}
  <div className="card p-5 md:p-8">
   <input className="mb-4 w-full border-0 bg-transparent font-display text-4xl outline-none md:text-6xl" placeholder="Your headline..." value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
   <textarea className="input mb-5" placeholder="Short excerpt..." value={form.excerpt} onChange={e=>setForm({...form,excerpt:e.target.value})}/>
   <div className="grid gap-3 md:grid-cols-3"><input className="input" placeholder="Cover image URL" value={form.coverImage} onChange={e=>setForm({...form,coverImage:e.target.value})}/><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["General","Technology","Design","Business","Culture","Lifestyle","Education"].map(x=><option key={x}>{x}</option>)}</select><input className="input" placeholder="Tags: react, design" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})}/></div>
   <div className="mt-6 flex flex-wrap gap-2 border-y border-black/10 py-3 dark:border-white/10">{[[Bold,"bold"],[Italic,"italic"],[Underline,"underline"],[Heading2,"formatBlock","<h2>"],[List,"insertUnorderedList"],[Quote,"formatBlock","<blockquote>"]].map(([Icon,c,v])=><button key={c} className="btn-ghost px-3" onClick={()=>cmd(c,v)}><Icon size={17}/></button>)}<button className="btn-ghost" onClick={()=>{const u=prompt("Image URL");if(u)cmd("insertImage",u)}}><Image size={17}/> Image</button><button className="btn-ghost" onClick={()=>{const u=prompt("Link URL");if(u)cmd("createLink",u)}}><LinkIcon size={17}/> Link</button></div>
   <div ref={editor} contentEditable suppressContentEditableWarning className="prose-blog min-h-[420px] py-6 outline-none" data-placeholder="Start writing..."/>
  </div>
 </div>
}
