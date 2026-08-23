import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { AuthCard } from "./Login";

export default function Register(){
 const [form,setForm]=useState({name:"",email:"",password:"",confirm:""});const [error,setError]=useState("");const {login}=useAuth();const nav=useNavigate();
 async function submit(e){e.preventDefault();if(form.password!==form.confirm)return setError("Passwords do not match");try{const {data}=await api.post("/auth/register",form);login(data);nav("/dashboard");}catch(e){setError(e.response?.data?.message||"Registration failed");}}
 return <AuthCard title="Join Full-Stack Blog Application" subtitle="Create your writer profile in a minute."><form onSubmit={submit} className="space-y-4">{error&&<div className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600">{error}</div>}<input className="input" placeholder="Full name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className="input" type="email" placeholder="Email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input className="input" type="password" minLength="6" placeholder="Password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><input className="input" type="password" placeholder="Confirm password" required value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})}/><button className="btn-primary w-full">Create account</button><p className="text-center text-sm opacity-70">Already registered? <Link className="text-orange" to="/login">Sign in</Link></p></form></AuthCard>;
}
