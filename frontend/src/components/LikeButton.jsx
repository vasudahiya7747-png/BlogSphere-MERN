import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { useState } from "react";

export default function LikeButton({ blog, onChange }) {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const liked = user && blog.likes?.some(id => (id._id || id).toString() === user.id?.toString());
  async function toggle() {
    if (!user) return alert("Please login to like stories.");
    if (busy) return;
    setBusy(true);
    try { const { data } = await api.post(`/blogs/${blog._id}/like`); onChange?.(data); } finally { setBusy(false); }
  }
  return <button onClick={toggle} disabled={busy} className={`btn-ghost ${liked ? "text-orange" : ""}`}><Heart size={17} fill={liked ? "currentColor" : "none"} /> {blog.likes?.length || 0}</button>;
}
