const router = require("express").Router();
const c = require("../controllers/notificationController");
const auth = require("../middleware/authMiddleware");
router.get("/", auth, c.list);
router.post("/read-all", auth, c.readAll);
module.exports = router;
