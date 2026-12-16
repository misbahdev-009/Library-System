const router = require("express").Router();
const c = require("../controllers/memberController");
const { protect, authorize } = require("../middlewares/auth");
router.use(protect, authorize("Admin", "Librarian"));
router.get("/", c.list);
router.post("/", c.create);
router.patch("/:id", c.update);
router.patch("/:id/deactivate", c.deactivate);
module.exports = router;
