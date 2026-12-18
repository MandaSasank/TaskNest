
const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const { title, description, subject, dueDate, priority, status } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ success: false, message: "Task title is required." });
  }

  if (!dueDate || Number.isNaN(new Date(dueDate).getTime())) {
    return res.status(400).json({ success: false, message: "A valid due date is required." });
  }

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    subject: subject || "General",
    dueDate,
    priority: priority || "Medium",
    status: status || "Pending",
  });

  res.status(201).json({ success: true, task });
};

exports.getTasks = async (req, res) => {
  const {
    search,
    status,
    priority,
    subject,
    sort,
    archived,
  } = req.query;

  const filter = { user: req.user._id };

  if (archived === "true") {
    filter.archived = true;
  } else if (archived !== "all") {
    filter.archived = { $ne: true };
  }

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (subject) filter.subject = subject;

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: escaped, $options: "i" } },
      { description: { $regex: escaped, $options: "i" } },
      { subject: { $regex: escaped, $options: "i" } },
    ];
  }

  let tasks = await Task.find(filter);

  if (sort === "oldest") {
    tasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === "priority") {
    const order = { High: 0, Medium: 1, Low: 2 };
    tasks.sort((a, b) => order[a.priority] - order[b.priority]);
  } else if (sort === "newest") {
    tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else {
    tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  res.json({ success: true, count: tasks.length, tasks });
};

exports.getTaskById = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.json({ success: true, task });
};

exports.updateTask = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  const allowed = [
    "title",
    "description",
    "subject",
    "dueDate",
    "priority",
    "status",
    "archived",
  ];

  allowed.forEach((field) => {
    if (req.body[field] !== undefined) task[field] = req.body[field];
  });

  if (!task.title || !task.title.trim()) {
    return res.status(400).json({ success: false, message: "Task title is required." });
  }

  await task.save();

  res.json({ success: true, task });
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.json({ success: true, message: "Task deleted successfully." });
};

exports.getTaskStats = async (req, res) => {
  const tasks = await Task.find({
    user: req.user._id,
    archived: { $ne: true },
  });

  const stats = {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    inProgress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    overdue: tasks.filter(
      (task) =>
        task.status !== "Completed" &&
        new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0))
    ).length,
  };

  res.json({ success: true, stats });
};
