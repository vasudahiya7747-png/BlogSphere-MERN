export default function EmptyState({ title = "Nothing here yet", text = "Try another search or create something new." }) {
  return <div className="card p-10 text-center"><div className="mx-auto mb-3 text-3xl">✦</div><h3 className="font-display text-2xl">{title}</h3><p className="mt-2 opacity-70">{text}</p></div>;
}
