const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  borrowedAt: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnedAt: { type: Date, default: null },
  fine: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ["Borrowed", "Returned"], default: "Borrowed" }
}, { timestamps: true });

module.exports = mongoose.model("Borrow", borrowSchema);
