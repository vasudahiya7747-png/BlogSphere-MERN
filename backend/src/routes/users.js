const router = require("express").Router();
const c = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");
router.get("/:id", c.profile);
router.put("/me", auth, c.updateMe);
router.post("/:id/follow", auth, c.follow);
module.exports = router;
