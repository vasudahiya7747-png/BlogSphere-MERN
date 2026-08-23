import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import api from "../services/api";
import BlogCard from "../components/BlogCard";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";
import { debounce } from "../utils/helpers";

const categories = ["All", "Technology", "Design", "Business", "Culture", "Lifestyle", "Education", "General"];

export default function Home() {
  const [params, setParams] = useSearchParams();
  const [blogs, setBlogs] = useState([]);
  const [trending, setTrending] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const q = params.get("q") || "";
  const category = params.get("category") || "All";
  const tag = params.get("tag") || "";
  const [search, setSearch] = useState(q);

  async function load(query = q) {
    setLoading(true);
    setError("");
    try {
      const [list, trend, feat] = await Promise.all([
        api.get("/blogs", { params: { q: query, category, tag } }),
        api.get("/blogs/trending"),
        api.get("/blogs/featured")
      ]);
      setBlogs(list.data.blogs || []); setTrending(trend.data || []); setFeatured(feat.data || null);
    } catch (e) {
      console.error(e);
      setError(e?.response?.data?.message || "We could not load the stories right now.");
      setBlogs([]);
      setTrending([]);
    } finally { setLoading(false); }
  }
  const live = useMemo(() => debounce(v => setParams(p => { v ? p.set("q", v) : p.delete("q"); return p; }), 300), [setParams]);
  useEffect(() => { load(); }, [q, category, tag]);

  function setCategory(c) { setParams(p => { c === "All" ? p.delete("category") : p.set("category", c); return p; }); }
  return <div className="container-page py-8 md:py-14">
    <section className="grid gap-8 lg:grid-cols-[1.5fr_.8fr]">
      <div className="rounded-[2rem] bg-ink p-7 text-white md:p-12">
        <div className="mb-5 text-xs font-bold uppercase tracking-[.3em] text-orange">Independent publishing</div>
        <h1 className="max-w-3xl font-display text-5xl leading-[.95] md:text-7xl">Ideas worth your attention.</h1>
        <p className="mt-6 max-w-xl text-base text-white/70 md:text-lg">Discover thoughtful writing from curious people building, creating and questioning the world.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/editor" className="btn-primary">Start writing <ArrowRight size={16}/></Link><a href="#stories" className="btn border border-white/20">Explore stories</a></div>
      </div>
      {featured ? <Link to={`/blog/${featured.slug}`} className="card group overflow-hidden"><img src={featured.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80"} className="h-72 w-full object-cover" alt=""/><div className="p-6"><div className="text-xs uppercase tracking-widest text-orange">Featured article</div><h2 className="mt-2 font-display text-3xl group-hover:text-orange">{featured.title}</h2><p className="mt-2 line-clamp-2 text-sm opacity-70">{featured.excerpt || "A thoughtful story from our community of writers."}</p></div></Link> : <div className="card overflow-hidden"><img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80" className="h-72 w-full object-cover" alt="Featured editorial story"/><div className="p-6"><div className="text-xs uppercase tracking-widest text-orange">Featured article</div><h2 className="mt-2 font-display text-3xl">Stories worth your attention.</h2><p className="mt-2 text-sm opacity-70">Publish a featured story from the editor dashboard to highlight it here.</p></div></div>}
    </section>

    <section id="stories" className="mt-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div><div className="text-xs uppercase tracking-[.25em] text-orange">The latest</div><h2 className="font-display text-4xl">Stories</h2></div>
        <div className="relative w-full md:max-w-sm"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50"/><input className="input rounded-full pl-10" value={search} onChange={e => { setSearch(e.target.value); live(e.target.value); }} placeholder="Live search..."/></div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{categories.map(c => <button key={c} onClick={()=>setCategory(c)} className={`btn-ghost ${category === c ? "border-orange text-orange" : ""}`}>{c}</button>)}</div>
      {loading ? <Loading label="Loading stories..."/> : error ? <div className="mt-8 card p-8 text-center"><div className="font-display text-2xl">Something went wrong</div><p className="mt-2 text-sm opacity-60">{error}</p><button className="btn-primary mt-5" onClick={() => load()}>Try again</button></div> : blogs.length ? <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogs.map(b => <BlogCard key={b._id} blog={b} onLike={()=>load()}/>)}</div> : <div className="mt-8"><EmptyState title="No stories found" text="Try another search, category or tag."/></div>}
    </section>

    <section className="mt-16">
      <div className="flex items-end justify-between"><div><div className="text-xs uppercase tracking-[.25em] text-orange">Popular now</div><h2 className="font-display text-4xl">Trending</h2></div></div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{trending.map((b,i)=><Link key={b._id} to={`/blog/${b.slug}`} className="card p-5 hover:border-orange"><div className="text-4xl font-display text-orange/60">0{i+1}</div><h3 className="mt-3 font-display text-xl">{b.title}</h3><p className="mt-2 text-sm opacity-60">{b.author?.name} · {b.views} views</p></Link>)}</div>
    </section>
  </div>;
}
