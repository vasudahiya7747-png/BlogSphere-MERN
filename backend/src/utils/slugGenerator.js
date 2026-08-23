const slugify = require("slugify");
const Blog = require("../models/Blog");

async function uniqueSlug(title, excludeId = null) {
  const base = slugify(title, { lower: true, strict: true }) || `post-${Date.now()}`;
  let slug = base;
  let i = 1;
  while (await Blog.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    slug = `${base}-${i++}`;
  }
  return slug;
}

module.exports = uniqueSlug;
