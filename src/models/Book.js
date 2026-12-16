const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  author: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, trim: true },
  isbn: { type: String, trim: true, unique: true, sparse: true },
  description: { type: String, default: "" },
  totalCopies: { type: Number, required: true, min: 1 },
  availableCopies: { type: Number, min: 0 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

bookSchema.pre("validate", function(next) {
  if (this.isNew && this.availableCopies == null) this.availableCopies = this.totalCopies;
  if (this.availableCopies > this.totalCopies) return next(new Error("Available copies cannot exceed total copies"));
  next();
});
module.exports = mongoose.model("Book", bookSchema);
