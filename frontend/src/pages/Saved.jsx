import { useEffect, useState } from "react";
import api from "../services/api";
import BlogCard from "../components/BlogCard";
import EmptyState from "../components/EmptyState";

export default function Saved(){
 const [blogs,setBlogs]=useState([]);
 useEffect(()=>{const ids=JSON.parse(localStorage.getItem("full-stack-blog-application_saved")||"[]");Promise.all(ids.map(id=>api.get(`/blogs/${id}`).then(r=>r.data.blog).catch(()=>null))).then(x=>setBlogs(x.filter(Boolean)))},[]);
 return <div className="container-page py-10"><h1 className="font-display text-5xl">Saved stories</h1><p className="mt-2 opacity-60">Your personal reading list.</p><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogs.length?blogs.map(b=><BlogCard key={b._id} blog={b}/>):<EmptyState title="Nothing saved yet" text="Use Save on any story to build your reading list."/>}</div></div>
}
