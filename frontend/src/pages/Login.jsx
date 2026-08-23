import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form,setForm]=useState({email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const {login}=useAuth(); const nav=useNavigate();
  async function submit(e){e.preventDefault();setError("");setBusy(true);try{const {data}=await api.post("/auth/login",form);login(data);nav("/dashboard");}catch(e){setError(e.response?.data?.message||"Login failed");}finally{setBusy(false);}}
  return <AuthCard title="Welcome back" subtitle="Sign in to continue your reading and writing journey."><form onSubmit={submit} className="space-y-4">{error&&<div className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600">{error}</div>}<div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div><label className="label">Password</label><input className="input" type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></div><button className="btn-primary w-full" disabled={busy}>{busy?"Signing in...":"Sign in"}</button><p className="text-center text-sm opacity-70">New here? <Link className="text-orange" to="/register">Create an account</Link></p></form></AuthCard>;
}
function AuthCard({title,subtitle,children}){return <div className="container-page flex min-h-[70vh] items-center justify-center py-10"><div className="card w-full max-w-md p-7 md:p-10"><div className="mb-7"><h1 className="font-display text-4xl">{title}</h1><p className="mt-2 text-sm opacity-60">{subtitle}</p></div>{children}</div></div>}
export { AuthCard };
