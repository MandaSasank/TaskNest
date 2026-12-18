
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    code: {
      type: String,
      trim: true,
      maxlength: 20,
      default: "",
    },
    semester: {
      type: String,
      trim: true,
      maxlength: 40,
      default: "",
    },
    course: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },
    color: {
      type: String,
      default: "#345d85",
    },
  },
  { timestamps: true }
);

subjectSchema.index({ user: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Subject", subjectSchema);
