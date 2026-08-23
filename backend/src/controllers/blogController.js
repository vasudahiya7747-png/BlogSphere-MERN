const Blog = require("../models/Blog");
const mongoose = require("mongoose");

function mongooseSafeObjectId(value) {
  return mongoose.Types.ObjectId.isValid(value);
}

const Comment = require("../models/Comment");
const User = require("../models/User");
const { searchBlogs } = require("../services/searchService");
const { notify } = require("../services/notificationService");
const { createReport } = require("../services/reportService");
const calculateReadingTime = require("../utils/calculateReadingTime");
const uniqueSlug = require("../utils/slugGenerator");
const trendingScore = require("../utils/trendingAlgorithm");

exports.list = async (req, res, next) => {
  try {
    const result = await searchBlogs(req.query);
    res.json(result);
  } catch (e) { next(e); }
};

exports.trending = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ status: "published" }).populate("author", "name avatar").limit(50);
    blogs.sort((a, b) => trendingScore(b) - trendingScore(a));
    res.json(blogs.slice(0, 8));
  } catch (e) { next(e); }
};

exports.featured = async (req, res, next) => {
  try {
    let blog = await Blog.findOne({ status: "published", featured: true }).populate("author", "name avatar bio").sort({ publishedAt: -1 });
    // Never leave the homepage featured slot empty: use the newest published story as a fallback.
    if (!blog) {
      blog = await Blog.findOne({ status: "published" }).populate("author", "name avatar bio").sort({ publishedAt: -1, createdAt: -1 });
    }
    res.json(blog);
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const query = mongooseSafeObjectId(req.params.id)
      ? { $or: [{ _id: req.params.id }, { slug: req.params.id }], status: "published" }
      : { slug: req.params.id, status: "published" };

    const blog = await Blog.findOne(query).populate("author", "name avatar bio followers");
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.views += 1;
    await blog.save();
    const comments = await Comment.find({ blog: blog._id }).populate("author", "name avatar").sort({ createdAt: 1 });
    res.json({ blog, comments });
  } catch (e) { next(e); }
};

// Used by the editor. Drafts are private and can only be opened by their owner/admin.
exports.getForEdit = async (req, res, next) => {
  try {
    if (!mongooseSafeObjectId(req.params.id)) return res.status(400).json({ message: "Invalid blog id" });
    const blog = await Blog.findById(req.params.id).populate("author", "name avatar bio followers");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    if (blog.author._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "You do not own this blog" });
    }
    res.json({ blog });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, excerpt, content, coverImage, category, tags, status, featured } = req.body;
    if (!title || !content) return res.status(400).json({ message: "Title and content are required" });
    const finalStatus = status === "published" ? "published" : "draft";
    const blog = await Blog.create({
      title, excerpt, content, coverImage, category: category || "General",
      tags: Array.isArray(tags) ? tags : [], status: finalStatus, featured: !!featured,
      author: req.user._id, slug: await uniqueSlug(title),
      readingTime: calculateReadingTime(content),
      publishedAt: finalStatus === "published" ? new Date() : null
    });
    res.status(201).json(await blog.populate("author", "name avatar"));
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ message: "You do not own this blog" });

    const data = req.body;
    if (data.title) { blog.title = data.title; blog.slug = await uniqueSlug(data.title, blog._id); }
    ["excerpt", "content", "coverImage", "category"].forEach(k => { if (data[k] !== undefined) blog[k] = data[k]; });
    if (Array.isArray(data.tags)) blog.tags = data.tags;
    if (data.status) {
      blog.status = data.status === "published" ? "published" : "draft";
      if (blog.status === "published" && !blog.publishedAt) blog.publishedAt = new Date();
    }
    if (data.featured !== undefined) blog.featured = !!data.featured;
    blog.readingTime = calculateReadingTime(blog.content);
    await blog.save();
    res.json(await blog.populate("author", "name avatar"));
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ message: "You do not own this blog" });
    await Comment.deleteMany({ blog: blog._id });
    await blog.deleteOne();
    res.json({ message: "Blog deleted" });
  } catch (e) { next(e); }
};

exports.toggleLike = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    const id = req.user._id.toString();
    const has = blog.likes.some(x => x.toString() === id);
    if (has) blog.likes.pull(req.user._id); else blog.likes.push(req.user._id);
    await blog.save();
    if (!has) await notify({ recipient: blog.author._id, actor: req.user._id, type: "like", message: `${req.user.name} liked your story`, blog: blog._id });
    res.json({ liked: !has, count: blog.likes.length });
  } catch (e) { next(e); }
};

exports.report = async (req, res, next) => {
  try {
    const report = await createReport({ blog: req.params.id, reporter: req.user._id, reason: req.body.reason || "Reported by user" });
    const blog = await Blog.findById(req.params.id);
    if (blog) await notify({ recipient: blog.author, actor: req.user._id, type: "report", message: "Your story has received a report", blog: blog._id });
    res.status(201).json(report);
  } catch (e) { next(e); }
};

exports.myBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id }).sort({ updatedAt: -1 });
    res.json(blogs);
  } catch (e) { next(e); }
};

exports.stats = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id });
    res.json({
      posts: blogs.length,
      published: blogs.filter(b => b.status === "published").length,
      drafts: blogs.filter(b => b.status === "draft").length,
      views: blogs.reduce((s, b) => s + b.views, 0),
      likes: blogs.reduce((s, b) => s + b.likes.length, 0)
    });
  } catch (e) { next(e); }
};
