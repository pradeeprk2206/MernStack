
const Task = require("../models/Task");
const User = require("../models/user");

// Admin assigns task
exports.createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      dueDate
    } = req.body;

    if (!title || !description || !assignedTo || !dueDate) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const user = await User.findById(assignedTo);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      assignedBy: req.user.id,
      priority,
      dueDate,
      status: "Pending"
    });

    res.status(201).json({
      message: "Task assigned successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Admin gets all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email");

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Admin updates a task
exports.updateTask = async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      status,
      dueDate
    } = req.body;

    if (!title || !description || !assignedTo || !dueDate) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const allowedPriorities = ["Low", "Medium", "High"];
    const allowedStatuses = ["Pending", "In Progress", "Completed"];

    if (!allowedPriorities.includes(priority) || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid priority or status"
      });
    }

    const user = await User.findById(assignedTo);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    task.title = title;
    task.description = description;
    task.assignedTo = assignedTo;
    task.priority = priority;
    task.status = status;
    task.dueDate = dueDate;

    await task.save();

    res.status(200).json({
      message: "Task updated successfully",
      task
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Admin deletes a task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// User gets assigned tasks
exports.getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user.id
    }).populate("assignedBy", "name email");

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// User updates task status
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = [
      "Pending",
      "In Progress",
      "Completed"
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    task.status = status;

    await task.save();

    res.status(200).json({
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
