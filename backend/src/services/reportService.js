const Report = require("../models/Report");
async function createReport(data) { return Report.create(data); }
module.exports = { createReport };
