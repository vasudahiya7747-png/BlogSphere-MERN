import { Copy, Share2 } from "lucide-react";
export default function ShareButtons() {
  async function share() {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else { await navigator.clipboard.writeText(location.href); alert("Link copied."); }
  }
  return <button onClick={share} className="btn-ghost"><Share2 size={17}/> Share</button>;
}
