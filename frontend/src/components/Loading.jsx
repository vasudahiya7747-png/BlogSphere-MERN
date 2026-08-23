export default function Loading({ label = "Loading..." }) {
  return <div className="flex min-h-32 items-center justify-center gap-3 text-sm opacity-70"><span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />{label}</div>;
}
