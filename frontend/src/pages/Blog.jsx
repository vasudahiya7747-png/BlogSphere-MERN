import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import Avatar from "../components/Avatar";
import LikeButton from "../components/LikeButton";
import BookmarkButton from "../components/BookmarkButton";
import ShareButtons from "../components/ShareButtons";
import Comment from "../components/Comment";
import Loading from "../components/Loading";
import { formatDate } from "../utils/helpers";
import { useAuth } from "../context/AuthContext";

export default function Blog(){
 const {slug}=useParams();const [data,setData]=useState(null);const [comment,setComment]=useState("");const {user}=useAuth();
 async function load(){
   try {
     const r=await api.get(`/blogs/${slug}`);
     setData(r.data);
     const id=r.data.blog._id;
     const old=JSON.parse(localStorage.getItem("full-stack-blog-application_history")||"[]");
     localStorage.setItem("full-stack-blog-application_history",JSON.stringify([id,...old.filter(x=>x!==id)].slice(0,30)));
   } catch (error) {
     console.error(error);
     setData({error:error?.response?.data?.message||"Unable to load this story."});
   }
 }
 useEffect(()=>{setData(null);load();},[slug]);
 if(!data)return <Loading/>;
 if(data.error)return <div className="container-page py-20 text-center"><h1 className="font-display text-4xl">Story unavailable</h1><p className="mt-3 opacity-60">{data.error}</p><Link className="btn-primary mt-6" to="/">Back home</Link></div>;
 const {blog,comments}=data;
 async function send(){if(!comment.trim())return;if(!user)return alert("Please login to comment.");await api.post(`/comments/blog/${blog._id}`,{body:comment});setComment("");load();}
 return <div className="container-page max-w-5xl py-10 md:py-16">
   <div className="mb-7 flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-orange"><span>{blog.category}</span><span>·</span><span>{blog.readingTime} min read</span><span>·</span><span>{blog.views} views</span></div>
   <h1 className="max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl">{blog.title}</h1>
   <p className="mt-6 max-w-3xl text-lg opacity-70">{blog.excerpt}</p>
   <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5 dark:border-white/10">
     <Link to={`/author/${blog.author?._id}`} className="flex items-center gap-3"><Avatar user={blog.author}/><div><strong>{blog.author?.name}</strong><div className="text-xs opacity-50">{formatDate(blog.publishedAt || blog.createdAt)}</div></div></Link>
     <div className="flex flex-wrap gap-2">
       {user && (user.id === blog.author?._id || user._id === blog.author?._id || user.role === "admin") && (
         <Link className="btn-ghost" to={`/editor?id=${blog._id}`}>✏️ Edit story</Link>
       )}
       <LikeButton blog={blog} onChange={x=>setData(d=>({...d,blog:{...d.blog,likes:Array(x.count).fill("x")}}))}/><BookmarkButton blog={blog}/><ShareButtons/>
     </div>
   </div>
   {blog.coverImage&&<img src={blog.coverImage} alt="" className="mt-10 max-h-[600px] w-full rounded-3xl object-cover"/>}
   <article className="prose-blog mx-auto mt-10 max-w-3xl text-[17px]" dangerouslySetInnerHTML={{__html:blog.content}}/>
   <div className="mx-auto mt-14 max-w-3xl border-t border-black/10 pt-8 dark:border-white/10">
     <h2 className="font-display text-3xl">Comments ({comments.length})</h2>
     {user?<div className="mt-5 flex gap-3"><Avatar user={user} size="sm"/><div className="flex-1"><textarea className="input min-h-28" placeholder="Join the conversation..." value={comment} onChange={e=>setComment(e.target.value)}/><button className="btn-primary mt-2" onClick={send}>Comment</button></div></div>:<p className="mt-4 text-sm opacity-60">Sign in to join the conversation.</p>}
     <div className="mt-8 space-y-6">{comments.filter(c=>!c.parent).map(c=><Comment key={c._id} comment={{...c,children:comments.filter(x=>x.parent===c._id)}} onRefresh={load}/>)}</div>
   </div>
 </div>
}
