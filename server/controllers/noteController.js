
const Note = require("../models/Note");
const Subject = require("../models/Subject");

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user._id })
    .populate("subject", "name color")
    .sort({ pinned: -1, updatedAt: -1 });

  res.json({ success: true, notes });
};

exports.createNote = async (req, res) => {
  const { title, content, subject, pinned } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ success: false, message: "Note title is required." });
  }

  if (subject) {
    const exists = await Subject.findOne({
      _id: subject,
      user: req.user._id,
    });

    if (!exists) {
      return res.status(400).json({ success: false, message: "Invalid subject." });
    }
  }

  const note = await Note.create({
    user: req.user._id,
    title,
    content,
    subject: subject || null,
    pinned: Boolean(pinned),
  });

  await note.populate("subject", "name color");

  res.status(201).json({ success: true, note });
};

exports.updateNote = async (req, res) => {
  const note = await Note.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!note) {
    return res.status(404).json({ success: false, message: "Note not found." });
  }

  if (req.body.subject) {
    const exists = await Subject.findOne({
      _id: req.body.subject,
      user: req.user._id,
    });

    if (!exists) {
      return res.status(400).json({ success: false, message: "Invalid subject." });
    }
  }

  ["title", "content", "pinned", "subject"].forEach((field) => {
    if (req.body[field] !== undefined) {
      note[field] = req.body[field] === "" && field === "subject"
        ? null
        : req.body[field];
    }
  });

  await note.save();
  await note.populate("subject", "name color");

  res.json({ success: true, note });
};

exports.deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!note) {
    return res.status(404).json({ success: false, message: "Note not found." });
  }

  res.json({ success: true, message: "Note deleted successfully." });
};
