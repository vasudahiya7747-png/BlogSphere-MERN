const Notification = require("../models/Notification");

async function notify(data) {
  if (!data.recipient || data.recipient.toString() === data.actor?.toString()) return;
  return Notification.create(data);
}

module.exports = { notify };
