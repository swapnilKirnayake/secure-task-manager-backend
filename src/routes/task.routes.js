const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const taskController = require("../controllers/task.controller");

// USER ROUTES
router.post("/", authMiddleware, taskController.createTask);
router.get("/", authMiddleware, taskController.getMyTasks);
router.put("/:id", authMiddleware, taskController.updateTask);
router.delete("/:id", authMiddleware, taskController.deleteTask);

// ADMIN ROUTE
router.get("/all", authMiddleware, roleMiddleware("admin"), taskController.getAllTasks);

module.exports = router;
