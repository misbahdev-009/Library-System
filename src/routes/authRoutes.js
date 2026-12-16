const router = require("express").Router();
const controller = require("../controllers/authController");
const validate = require("../middlewares/validate");
const { protect } = require("../middlewares/auth");
const { registerRules, loginRules } = require("../validators");
router.post("/register", registerRules, validate, controller.register);
router.post("/login", loginRules, validate, controller.login);
router.get("/me", protect, controller.me);
module.exports = router;
