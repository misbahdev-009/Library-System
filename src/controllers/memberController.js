const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { success } = require("../utils/apiResponse");
const { getPagination } = require("../utils/pagination");

exports.list = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { role: "Member" };
  if (req.query.active === "true") filter.isActive = true;
  if (req.query.active === "false") filter.isActive = false;
  const [members, total] = await Promise.all([User.find(filter).select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit), User.countDocuments(filter)]);
  success(res, 200, "Members retrieved", members, { page, limit, total, pages: Math.ceil(total / limit) });
});
exports.create = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) throw new ApiError(409, "Email already exists");
  const member = await User.create({ name, email, password, role: "Member" });
  success(res, 201, "Member created", { id: member._id, name: member.name, email: member.email, role: member.role });
});
exports.update = asyncHandler(async (req, res) => {
  const allowed = {};
  for (const key of ["name", "email"]) if (req.body[key] !== undefined) allowed[key] = req.body[key];
  const member = await User.findOneAndUpdate({ _id: req.params.id, role: "Member" }, allowed, { new: true, runValidators: true }).select("-password");
  if (!member) throw new ApiError(404, "Member not found");
  success(res, 200, "Member updated", member);
});
exports.deactivate = asyncHandler(async (req, res) => {
  const member = await User.findOneAndUpdate({ _id: req.params.id, role: "Member" }, { isActive: false }, { new: true }).select("-password");
  if (!member) throw new ApiError(404, "Member not found");
  success(res, 200, "Member deactivated", member);
});
