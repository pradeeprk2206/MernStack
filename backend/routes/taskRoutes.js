const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
  getMyTasks,
  updateTaskStatus
} = require("../controller/taskController");

const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

// Admin routes
router.post(
  "/assign",
  authMiddleware,
  roleMiddleware("admin"),
  createTask
);

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAllTasks
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateTask
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteTask
);

// User routes
router.get(
  "/my-tasks",
  authMiddleware,
  getMyTasks
);

router.put(
  "/update/:id",
  authMiddleware,
  updateTaskStatus
);

module.exports = router;