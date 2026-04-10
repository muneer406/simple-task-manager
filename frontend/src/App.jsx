import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  getTasks,
  createTask,
  toggleTask,
  deleteTask,
  updateTaskTitle,
} from "./services/api";
import "./styles.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [filterType, setFilterType] = useState("all");

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const fetchedTasks = await getTasks();
      setTasks(fetchedTasks);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (title) => {
    try {
      setIsSubmitting(true);
      setErrorMessage("");
      await createTask(title);
      await loadTasks();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleTask = async (id, completed) => {
    try {
      setIsUpdating(true);
      setErrorMessage("");
      await toggleTask(id, completed);
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? { ...task, completed } : task,
        ),
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setIsUpdating(true);
      setErrorMessage("");
      await deleteTask(id);
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id),
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleEditTaskTitle = async (id, title) => {
    try {
      setIsUpdating(true);
      setErrorMessage("");
      await updateTaskTitle(id, title);
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? { ...task, title: title.trim() } : task,
        ),
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  const visibleTasks = tasks.filter((task) => {
    if (filterType === "active") {
      return !task.completed;
    }

    if (filterType === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <main className="container">
      <h1>Task Manager</h1>
      <TaskForm onCreateTask={handleCreateTask} isSubmitting={isSubmitting} />

      <div className="filter-controls">
        <button
          className={filterType === "all" ? "active-filter" : ""}
          onClick={() => setFilterType("all")}
          type="button"
        >
          All
        </button>
        <button
          className={filterType === "active" ? "active-filter" : ""}
          onClick={() => setFilterType("active")}
          type="button"
        >
          Active
        </button>
        <button
          className={filterType === "completed" ? "active-filter" : ""}
          onClick={() => setFilterType("completed")}
          type="button"
        >
          Completed
        </button>
      </div>

      {isLoading && <p>Loading...</p>}
      {!isLoading && errorMessage && (
        <p className="error-state">{errorMessage}</p>
      )}
      {!isLoading && (
        <TaskList
          tasks={visibleTasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onEditTaskTitle={handleEditTaskTitle}
          isUpdating={isUpdating}
        />
      )}
    </main>
  );
}

export default App;
