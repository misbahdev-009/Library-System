const router = require("express").Router();
const c = require("../controllers/borrowController");
const { protect, authorize } = require("../middlewares/auth");
router.use(protect);
router.post("/", c.borrow);
router.patch("/:id/return", c.returnBook);
router.get("/history", c.history);
router.get("/overdue", authorize("Admin", "Librarian"), c.overdue);
module.exports = router;
