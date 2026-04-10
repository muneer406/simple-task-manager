const express = require("express");
const {
    getTasks,
    createTask,
    patchTask,
    patchTaskTitle,
    deleteTask
} = require("../controllers/taskController");

const router = express.Router();

router.get("/tasks", getTasks);
router.post("/tasks", createTask);
router.patch("/tasks/:id", patchTask);
router.patch("/tasks/:id/title", patchTaskTitle);
router.delete("/tasks/:id", deleteTask);

module.exports = router;
