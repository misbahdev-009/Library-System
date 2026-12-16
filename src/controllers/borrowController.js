const Borrow = require("../models/Borrow");
const Book = require("../models/Book");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { success } = require("../utils/apiResponse");
const { borrowLimit, borrowDays, finePerDay } = require("../utils/config");

exports.borrow = asyncHandler(async (req, res) => {
  const memberId = req.user.role === "Member" ? req.user._id : req.body.memberId;
  if (!memberId) throw new ApiError(400, "memberId is required for staff borrowing on behalf of a member");
  const member = await User.findOne({ _id: memberId, role: "Member", isActive: true });
  if (!member) throw new ApiError(404, "Active member not found");
  const book = await Book.findOneAndUpdate({ _id: req.body.bookId, isActive: true, availableCopies: { $gt: 0 } }, { $inc: { availableCopies: -1 } }, { new: true });
  if (!book) throw new ApiError(409, "Book is unavailable");
  const activeCount = await Borrow.countDocuments({ member: memberId, status: "Borrowed" });
  if (activeCount >= borrowLimit()) {
    await Book.updateOne({ _id: book._id }, { $inc: { availableCopies: 1 } });
    throw new ApiError(409, `Borrow limit of ${borrowLimit()} active books reached`);
  }
  const dueDate = new Date(Date.now() + borrowDays() * 86400000);
  const record = await Borrow.create({ book: book._id, member: memberId, dueDate });
  await record.populate("book member", "title author name email");
  success(res, 201, "Book borrowed", record);
});

exports.returnBook = asyncHandler(async (req, res) => {
  const record = await Borrow.findOne({ _id: req.params.id, status: "Borrowed" });
  if (!record) throw new ApiError(404, "Active borrow record not found");
  if (req.user.role === "Member" && String(record.member) !== String(req.user._id)) throw new ApiError(403, "This is not your borrow record");
  const returnedAt = new Date();
  const overdueDays = Math.max(0, Math.ceil((returnedAt - record.dueDate) / 86400000));
  record.returnedAt = returnedAt;
  record.fine = overdueDays * finePerDay();
  record.status = "Returned";
  await record.save();
  await Book.updateOne({ _id: record.book }, { $inc: { availableCopies: 1 } });
  await record.populate("book member", "title author name email");
  success(res, 200, "Book returned", record);
});

exports.history = asyncHandler(async (req, res) => {
  const filter = req.user.role === "Member" ? { member: req.user._id } : {};
  if (req.query.status) filter.status = req.query.status;
  const records = await Borrow.find(filter).populate("book", "title author").populate("member", "name email").sort({ createdAt: -1 });
  success(res, 200, "Borrow history retrieved", records);
});
exports.overdue = asyncHandler(async (req, res) => {
  const records = await Borrow.find({ status: "Borrowed", dueDate: { $lt: new Date() } }).populate("book", "title author").populate("member", "name email").sort({ dueDate: 1 });
  success(res, 200, "Overdue books retrieved", records);
});
