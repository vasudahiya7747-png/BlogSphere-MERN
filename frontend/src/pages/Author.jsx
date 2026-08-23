import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import BlogCard from "../components/BlogCard";
import Loading from "../components/Loading";

export default function Author(){
 const {id}=useParams();const {user,setUser}=useAuth();const [data,setData]=useState(null);
 useEffect(()=>{api.get(`/users/${id}`).then(r=>setData(r.data))},[id]);
 if(!data)return <Loading/>;
 const following=user?.following?.some(x=>(x._id||x).toString()===id);
 async function follow(){const r=await api.post(`/users/${id}/follow`);setUser(u=>({...u,following:r.data.following?[...u.following,id]:u.following.filter(x=>(x._id||x).toString()!==id)}));setData(d=>({...d,user:{...d.user,followers:Array(r.data.followers).fill("x")}}));}
 return <div className="container-page py-10"><div className="card flex flex-col gap-5 p-7 md:flex-row md:items-center"><Avatar user={data.user} size="lg"/><div className="flex-1"><h1 className="font-display text-4xl">{data.user.name}</h1><p className="mt-2 max-w-2xl opacity-70">{data.user.bio||"Writer on Full-Stack Blog Application."}</p><div className="mt-3 text-sm opacity-50">{data.user.followers?.length||0} followers · {data.blogs.length} stories</div></div>{user&&user.id!==id&&<button className={following?"btn-ghost":"btn-primary"} onClick={follow}>{following?"Following":"Follow"}</button>}</div><h2 className="mt-12 font-display text-4xl">Published stories</h2><div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{data.blogs.map(b=><BlogCard key={b._id} blog={b}/>)}</div></div>
}
