const router = require("express").Router();
const c = require("../controllers/commentController");
const auth = require("../middleware/authMiddleware");
router.post("/blog/:blogId", auth, c.create);
router.delete("/:id", auth, c.remove);
router.post("/:id/like", auth, c.like);
module.exports = router;
