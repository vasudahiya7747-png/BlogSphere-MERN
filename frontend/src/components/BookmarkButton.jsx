import { Bookmark } from "lucide-react";
import { useState } from "react";

export default function BookmarkButton({ blog }) {
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("full-stack-blog-application_saved") || "[]").includes(blog._id));
  function toggle() {
    const current = JSON.parse(localStorage.getItem("full-stack-blog-application_saved") || "[]");
    const next = current.includes(blog._id) ? current.filter(x => x !== blog._id) : [...current, blog._id];
    localStorage.setItem("full-stack-blog-application_saved", JSON.stringify(next)); setSaved(!saved);
  }
  return <button onClick={toggle} className={`btn-ghost ${saved ? "text-orange" : ""}`}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}</button>;
}
