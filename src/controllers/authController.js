const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { success } = require("../utils/apiResponse");

const tokenFor = user => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) throw new ApiError(409, "Email is already registered");
  const user = await User.create({ name, email, password, role: "Member" });
  success(res, 201, "Registration successful", { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token: tokenFor(user) });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !user.isActive || !(await user.comparePassword(password))) throw new ApiError(401, "Invalid email or password");
  success(res, 200, "Login successful", { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token: tokenFor(user) });
});

exports.me = asyncHandler(async (req, res) => {
  success(res, 200, "Current user", { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role });
});
