
const Subject = require("../models/Subject");
const Note = require("../models/Note");
const Task = require("../models/Task");

exports.getSubjects = async (req, res) => {
  const subjects = await Subject.find({ user: req.user._id }).sort({ name: 1 });
  res.json({ success: true, subjects });
};

exports.createSubject = async (req, res) => {
  const { name, code, semester, course, color } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: "Subject name is required." });
  }

  const subject = await Subject.create({
    user: req.user._id,
    name,
    code,
    semester,
    course,
    color,
  });

  res.status(201).json({ success: true, subject });
};

exports.updateSubject = async (req, res) => {
  const subject = await Subject.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!subject) {
    return res.status(404).json({ success: false, message: "Subject not found." });
  }

  const fields = ["name", "code", "semester", "course", "color"];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) subject[field] = req.body[field];
  });

  await subject.save();

  res.json({ success: true, subject });
};

exports.deleteSubject = async (req, res) => {
  const subject = await Subject.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!subject) {
    return res.status(404).json({ success: false, message: "Subject not found." });
  }

  await Promise.all([
    Note.updateMany(
      { user: req.user._id, subject: subject._id },
      { $set: { subject: null } }
    ),
    Task.updateMany(
      { user: req.user._id, subject: subject.name },
      { $set: { subject: "General" } }
    ),
  ]);

  await subject.deleteOne();

  res.json({ success: true, message: "Subject deleted successfully." });
};
