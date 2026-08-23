export const formatDate = (date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
export const debounce = (fn, delay = 300) => { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); }; };
export const readingTime = (html = "") => Math.max(1, Math.ceil(html.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length / 220));
