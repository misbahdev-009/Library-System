const Book = require("../models/Book");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { success } = require("../utils/apiResponse");
const { getPagination } = require("../utils/pagination");

exports.list = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { isActive: true };
  for (const field of ["title", "author", "category"]) if (req.query[field]) filter[field] = { $regex: req.query[field], $options: "i" };
  if (req.query.available === "true") filter.availableCopies = { $gt: 0 };
  const [items, total] = await Promise.all([Book.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit), Book.countDocuments(filter)]);
  success(res, 200, "Books retrieved", items, { page, limit, total, pages: Math.ceil(total / limit) });
});
exports.getOne = asyncHandler(async (req, res) => {
  const book = await Book.findOne({ _id: req.params.id, isActive: true });
  if (!book) throw new ApiError(404, "Book not found");
  success(res, 200, "Book retrieved", book);
});
exports.create = asyncHandler(async (req, res) => {
  const book = await Book.create(req.body);
  success(res, 201, "Book created", book);
});
exports.update = asyncHandler(async (req, res) => {
  const book = await Book.findOneAndUpdate({ _id: req.params.id, isActive: true }, req.body, { new: true, runValidators: true });
  if (!book) throw new ApiError(404, "Book not found");
  success(res, 200, "Book updated", book);
});
exports.remove = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!book) throw new ApiError(404, "Book not found");
  success(res, 200, "Book deactivated", book);
});
