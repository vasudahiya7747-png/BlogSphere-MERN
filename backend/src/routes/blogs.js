const router = require("express").Router();
const c = require("../controllers/blogController");
const auth = require("../middleware/authMiddleware");

router.get("/", c.list);
router.get("/featured", c.featured);
router.get("/trending", c.trending);
router.get("/mine", auth, c.myBlogs);
router.get("/stats", auth, c.stats);
router.get("/:id/edit", auth, c.getForEdit);
router.get("/:id", c.getOne);
router.post("/", auth, c.create);
router.put("/:id", auth, c.update);
router.delete("/:id", auth, c.remove);
router.post("/:id/like", auth, c.toggleLike);
router.post("/:id/report", auth, c.report);
module.exports = router;
