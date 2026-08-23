const Notification = require("../models/Notification");

exports.list = async (req, res, next) => {
  try { res.json(await Notification.find({ recipient: req.user._id }).populate("actor", "name avatar").sort({ createdAt: -1 }).limit(50)); }
  catch (e) { next(e); }
};
exports.readAll = async (req, res, next) => {
  try { await Notification.updateMany({ recipient: req.user._id, read: false }, { read: true }); res.json({ ok: true }); }
  catch (e) { next(e); }
};
