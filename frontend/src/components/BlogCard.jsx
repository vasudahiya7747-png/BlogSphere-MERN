import { Link } from "react-router-dom";
import { Clock, Eye } from "lucide-react";
import Avatar from "./Avatar";
import LikeButton from "./LikeButton";
import BookmarkButton from "./BookmarkButton";
import { formatDate } from "../utils/helpers";

export default function BlogCard({ blog, compact = false, onLike }) {
  return <article className={`card overflow-hidden transition hover:-translate-y-0.5 ${compact ? "" : ""}`}>
    {blog.coverImage && <Link to={`/blog/${blog.slug}`}><img src={blog.coverImage} alt="" className={`${compact ? "h-40" : "h-56"} w-full object-cover`}/></Link>}
    <div className="p-5">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs uppercase tracking-widest text-orange"><span>{blog.category}</span><span>{blog.status}</span></div>
      <Link to={`/blog/${blog.slug}`}><h3 className="font-display text-2xl leading-tight hover:text-orange">{blog.title}</h3></Link>
      <p className="mt-2 line-clamp-2 text-sm opacity-70">{blog.excerpt || blog.content?.replace(/<[^>]*>/g," ").slice(0,150)}</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Link to={`/author/${blog.author?._id}`} className="flex items-center gap-2"><Avatar user={blog.author} size="sm"/><div><div className="text-sm font-semibold">{blog.author?.name}</div><div className="text-xs opacity-50">{formatDate(blog.publishedAt || blog.createdAt)}</div></div></Link>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs opacity-70"><span className="flex items-center gap-1"><Clock size={13}/>{blog.readingTime || 1} min</span><span className="flex items-center gap-1"><Eye size={13}/>{blog.views || 0}</span><LikeButton blog={blog} onChange={onLike}/><BookmarkButton blog={blog}/></div>
    </div>
  </article>;
}
