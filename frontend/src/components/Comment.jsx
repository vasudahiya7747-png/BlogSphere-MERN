import { useState } from "react";
import { Reply, Trash2 } from "lucide-react";
import api from "../services/api";
import Avatar from "./Avatar";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/helpers";

export default function Comment({ comment, onRefresh }) {
  const { user } = useAuth();
  const [reply, setReply] = useState(false);
  const [text, setText] = useState("");
  const children = comment.children || [];
  async function send() {
    if (!text.trim()) return;
    await api.post(`/comments/blog/${comment.blog}`, { body: text, parent: comment._id });
    setText(""); setReply(false); onRefresh();
  }
  async function remove() { await api.delete(`/comments/${comment._id}`); onRefresh(); }
  return <div className="flex gap-3">
    <Avatar user={comment.author} size="sm"/>
    <div className="flex-1">
      <div className="rounded-2xl bg-black/5 p-4 dark:bg-white/5">
        <div className="flex justify-between gap-3"><strong>{comment.author?.name}</strong><span className="text-xs opacity-50">{formatDate(comment.createdAt)}</span></div>
        <p className="mt-1 whitespace-pre-wrap">{comment.body}</p>
      </div>
      <div className="mt-2 flex gap-3">
        <button className="text-xs opacity-60 hover:opacity-100" onClick={() => setReply(v => !v)}><Reply size={13} className="mr-1 inline"/>Reply</button>
        {user && (user.id === comment.author?._id || user.role === "admin") && <button className="text-xs text-red-500" onClick={remove}><Trash2 size={13} className="mr-1 inline"/>Delete</button>}
      </div>
      {reply && <div className="mt-3 flex gap-2"><input className="input" value={text} onChange={e => setText(e.target.value)} placeholder="Write a reply..." /><button className="btn-primary" onClick={send}>Send</button></div>}
      {children.length > 0 && <div className="mt-4 space-y-4 border-l pl-4 dark:border-white/10">{children.map(c => <Comment key={c._id} comment={c} onRefresh={onRefresh}/>)}</div>}
    </div>
  </div>;
}
