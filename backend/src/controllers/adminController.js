const Blog = require("../models/Blog");
const Report = require("../models/Report");
const User = require("../models/User");

exports.overview = async (req, res, next) => {
  try {
    const [users, blogs, reports, openReports] = await Promise.all([
      User.countDocuments(), Blog.countDocuments(), Report.countDocuments(), Report.countDocuments({ status: "open" })
    ]);
    res.json({ users, blogs, reports, openReports });
  } catch (e) { next(e); }
};

exports.reports = async (req, res, next) => {
  try { res.json(await Report.find().populate("reporter", "name email").populate("blog", "title status author").sort({ createdAt: -1 })); }
  catch (e) { next(e); }
};

exports.updateReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(report);
  } catch (e) { next(e); }
};

exports.moderateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (e) { next(e); }
};
