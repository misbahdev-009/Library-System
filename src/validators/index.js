const { body, param } = require("express-validator");

exports.registerRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
];
exports.loginRules = [
  body("email").isEmail(),
  body("password").notEmpty()
];
exports.bookRules = [
  body("title").trim().notEmpty(),
  body("author").trim().notEmpty(),
  body("category").trim().notEmpty(),
  body("totalCopies").isInt({ min: 1 })
];
exports.idRule = [param("id").isMongoId().withMessage("Invalid ID")];
