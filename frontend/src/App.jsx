import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Blog from "./pages/Blog";
import Editor from "./pages/Editor";
import MyBlogs from "./pages/MyBlogs";
import Dashboard from "./pages/Dashboard";
import Author from "./pages/Author";
import Notifications from "./pages/Notifications";
import History from "./pages/History";
import Saved from "./pages/Saved";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import { useAuth } from "./context/AuthContext";

function Protected({children}){const {user,loading}=useAuth();if(loading)return null;return user?children:<Navigate to="/login"/>}
function AdminOnly(){const {user}=useAuth();return user?.role==="admin"?<Admin/>:<Navigate to="/"/>}

export default function App(){
 return <Routes><Route element={<AppLayout/>}><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/blog/:slug" element={<Blog/>}/><Route path="/author/:id" element={<Author/>}/><Route path="/editor" element={<Protected><Editor/></Protected>}/><Route path="/my-blogs" element={<Protected><MyBlogs/></Protected>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="/notifications" element={<Protected><Notifications/></Protected>}/><Route path="/history" element={<Protected><History/></Protected>}/><Route path="/saved" element={<Protected><Saved/></Protected>}/><Route path="/admin" element={<Protected><AdminOnly/></Protected>}/><Route path="*" element={<NotFound/>}/></Route></Routes>
}
