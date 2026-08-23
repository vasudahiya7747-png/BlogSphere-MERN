const Blog = require("../models/Blog");

async function searchBlogs({ q, category, tag, page = 1, limit = 12 }) {
  const filter = { status: "published" };
  if (q) filter.$text = { $search: q };
  if (category && category !== "All") filter.category = category;
  if (tag) filter.tags = tag;

  const skip = (Number(page) - 1) * Number(limit);
  const [blogs, total] = await Promise.all([
    Blog.find(filter).populate("author", "name avatar bio").sort(q ? { score: { $meta: "textScore" } } : { publishedAt: -1 }).skip(skip).limit(Number(limit)),
    Blog.countDocuments(filter)
  ]);

  return { blogs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
}

module.exports = { searchBlogs };
