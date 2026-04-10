const fs = require("fs");
const path = require("path");

const TASKS_FILE_PATH = path.join(__dirname, "..", "data", "tasks.json");

const readTasksFromFile = () => {
    try {
        if (!fs.existsSync(TASKS_FILE_PATH)) {
            return [];
        }

        const fileContent = fs.readFileSync(TASKS_FILE_PATH, "utf-8");
        const parsedTasks = JSON.parse(fileContent || "[]");
        return Array.isArray(parsedTasks) ? parsedTasks : [];
    } catch (error) {
        return [];
    }
};

const persistTasks = () => {
    const dataDirectory = path.dirname(TASKS_FILE_PATH);

    if (!fs.existsSync(dataDirectory)) {
        fs.mkdirSync(dataDirectory, { recursive: true });
    }

    fs.writeFileSync(TASKS_FILE_PATH, JSON.stringify(tasks, null, 2));
};

let tasks = readTasksFromFile();

const getAllTasks = () => {
    return tasks;
};

const addTask = (task) => {
    tasks.push(task);
    persistTasks();
    return task;
};

const findTaskById = (id) => {
    return tasks.find((task) => task.id === id);
};

const updateTaskCompletion = (id, completed) => {
    const task = findTaskById(id);

    if (!task) {
        return null;
    }

    task.completed = completed;
    persistTasks();
    return task;
};

const updateTaskTitle = (id, title) => {
    const task = findTaskById(id);

    if (!task) {
        return null;
    }

    task.title = title;
    persistTasks();
    return task;
};

const removeTaskById = (id) => {
    const initialLength = tasks.length;
    tasks = tasks.filter((task) => task.id !== id);
    if (tasks.length !== initialLength) {
        persistTasks();
    }
    return tasks.length !== initialLength;
};

const clearAllTasks = () => {
    tasks = [];
    persistTasks();
};

module.exports = {
    getAllTasks,
    addTask,
    findTaskById,
    updateTaskCompletion,
    updateTaskTitle,
    removeTaskById,
    clearAllTasks
};
