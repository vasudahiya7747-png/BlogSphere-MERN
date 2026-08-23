const User = require("../models/User");
const Blog = require("../models/Blog");
const { notify } = require("../services/notificationService");

exports.profile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("name bio avatar role followers following createdAt");
    if (!user) return res.status(404).json({ message: "Author not found" });
    const blogs = await Blog.find({ author: user._id, status: "published" }).sort({ publishedAt: -1 });
    res.json({ user, blogs });
  } catch (e) { next(e); }
};

exports.updateMe = async (req, res, next) => {
  try {
    const { name, bio, avatar } = req.body;
    if (name !== undefined) req.user.name = name;
    if (bio !== undefined) req.user.bio = bio;
    if (avatar !== undefined) req.user.avatar = avatar;
    await req.user.save();
    res.json({ user: req.user });
  } catch (e) { next(e); }
};

exports.follow = async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) return res.status(400).json({ message: "You cannot follow yourself" });
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "User not found" });
    const following = req.user.following.some(x => x.toString() === target._id.toString());
    if (following) {
      req.user.following.pull(target._id); target.followers.pull(req.user._id);
    } else {
      req.user.following.push(target._id); target.followers.push(req.user._id);
      await notify({ recipient: target._id, actor: req.user._id, type: "follow", message: `${req.user.name} started following you` });
    }
    await req.user.save(); await target.save();
    res.json({ following: !following, followers: target.followers.length });
  } catch (e) { next(e); }
};
