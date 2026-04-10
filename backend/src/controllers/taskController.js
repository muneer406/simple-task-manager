const {
    getAllTasks,
    addTask,
    updateTaskCompletion,
    updateTaskTitle,
    removeTaskById
} = require("../models/taskModel");
const generateId = require("../utils/generateId");

const getTasks = (req, res) => {
    return res.status(200).json(getAllTasks());
};

const createTask = (req, res) => {
    const { title } = req.body;

    if (typeof title !== "string") {
        return res.status(400).json({ error: "Title is required" });
    }

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
        return res.status(400).json({ error: "Title cannot be empty" });
    }

    const task = {
        id: generateId(),
        title: trimmedTitle,
        completed: false,
        createdAt: new Date().toISOString()
    };

    addTask(task);
    return res.status(201).json(task);
};

const patchTask = (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
        return res.status(400).json({ error: "Completed must be a boolean" });
    }

    const updatedTask = updateTaskCompletion(id, completed);

    if (!updatedTask) {
        return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ message: "Task updated" });
};

const patchTaskTitle = (req, res) => {
    const { id } = req.params;
    const { title } = req.body;

    if (typeof title !== "string") {
        return res.status(400).json({ error: "Title is required" });
    }

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
        return res.status(400).json({ error: "Title cannot be empty" });
    }

    const updatedTask = updateTaskTitle(id, trimmedTitle);

    if (!updatedTask) {
        return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ message: "Task title updated" });
};

const deleteTask = (req, res) => {
    const { id } = req.params;
    const wasDeleted = removeTaskById(id);

    if (!wasDeleted) {
        return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted" });
};

module.exports = {
    getTasks,
    createTask,
    patchTask,
    patchTaskTitle,
    deleteTask
};
