export default function Avatar({ user, size = "md" }) {
  const cls = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10";
  return user?.avatar
    ? <img src={user.avatar} alt={user.name} className={`${cls} rounded-full object-cover`} />
    : <div className={`${cls} flex items-center justify-center rounded-full bg-ink text-white dark:bg-orange font-bold`}>{user?.name?.slice(0,1)?.toUpperCase() || "?"}</div>;
}
