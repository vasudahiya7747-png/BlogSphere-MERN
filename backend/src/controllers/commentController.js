const Comment = require("../models/Comment");
const Blog = require("../models/Blog");
const { notify } = require("../services/notificationService");

exports.create = async (req, res, next) => {
  try {
    const { body, parent } = req.body;
    if (!body?.trim()) return res.status(400).json({ message: "Comment cannot be empty" });
    const blog = await Blog.findById(req.params.blogId);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    const comment = await Comment.create({ blog: blog._id, author: req.user._id, body: body.trim(), parent: parent || null });
    await notify({
      recipient: parent ? (await Comment.findById(parent)).author : blog.author,
      actor: req.user._id,
      type: parent ? "reply" : "comment",
      message: parent ? `${req.user.name} replied to your comment` : `${req.user.name} commented on your story`,
      blog: blog._id
    });
    res.status(201).json(await comment.populate("author", "name avatar"));
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: "Comment not found" });
    if (c.author.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ message: "Not allowed" });
    await Comment.deleteMany({ $or: [{ _id: c._id }, { parent: c._id }] });
    res.json({ message: "Comment deleted" });
  } catch (e) { next(e); }
};

exports.like = async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: "Comment not found" });
    const has = c.likes.some(x => x.toString() === req.user._id.toString());
    has ? c.likes.pull(req.user._id) : c.likes.push(req.user._id);
    await c.save();
    res.json({ liked: !has, count: c.likes.length });
  } catch (e) { next(e); }
};
