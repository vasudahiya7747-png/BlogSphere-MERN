import { useEffect } from "react";
import { useNotifications } from "../context/NotificationContext";
import Avatar from "../components/Avatar";
import { formatDate } from "../utils/helpers";

export default function Notifications(){
 const {notifications,readAll}=useNotifications();useEffect(()=>{readAll()},[]);
 return <div className="container-page max-w-3xl py-10"><div className="flex items-end justify-between"><div><div className="text-xs uppercase tracking-widest text-orange">Inbox</div><h1 className="font-display text-5xl">Notifications</h1></div><button className="btn-ghost" onClick={readAll}>Mark all read</button></div><div className="mt-7 space-y-3">{notifications.length?notifications.map(n=><div key={n._id} className={`card flex gap-3 p-4 ${n.read?"":"border-orange/40"}`}><Avatar user={n.actor} size="sm"/><div><p>{n.message}</p><div className="mt-1 text-xs opacity-50">{formatDate(n.createdAt)}</div></div></div>):<div className="card p-8 text-center opacity-60">No notifications yet.</div>}</div></div>
}
