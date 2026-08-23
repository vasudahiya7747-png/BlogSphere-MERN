import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import EmptyState from "../components/EmptyState";
import BlogCard from "../components/BlogCard";

export default function History(){
 const [blogs,setBlogs]=useState([]);
 useEffect(()=>{const ids=JSON.parse(localStorage.getItem("full-stack-blog-application_history")||"[]");Promise.all(ids.slice(0,20).map(id=>api.get(`/blogs/${id}`).then(r=>r.data.blog).catch(()=>null))).then(x=>setBlogs(x.filter(Boolean)))},[]);
 return <div className="container-page py-10"><h1 className="font-display text-5xl">Reading history</h1><p className="mt-2 opacity-60">Stories you've opened recently.</p><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogs.length?blogs.map(b=><BlogCard key={b._id} blog={b}/>):<EmptyState title="Your history is empty" text="Open a story and it will appear here."/>}</div></div>
}
