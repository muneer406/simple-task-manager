import { useState } from "react";

function TaskItem({
  task,
  onToggleTask,
  onDeleteTask,
  onEditTaskTitle,
  isUpdating,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  const handleSave = async () => {
    await onEditTaskTitle(task.id, editedTitle);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setIsEditing(false);
  };

  return (
    <li className="task-item">
      <div className="task-main">
        <label>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={(event) => onToggleTask(task.id, event.target.checked)}
            disabled={isUpdating || isEditing}
          />
          {!isEditing && (
            <span className={task.completed ? "completed" : ""}>
              {task.title}
            </span>
          )}
        </label>

        {isEditing && (
          <input
            className="edit-input"
            type="text"
            value={editedTitle}
            onChange={(event) => setEditedTitle(event.target.value)}
            disabled={isUpdating}
          />
        )}
      </div>

      <div className="task-actions">
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} disabled={isUpdating}>
            Edit
          </button>
        )}
        {isEditing && (
          <button onClick={handleSave} disabled={isUpdating}>
            Save
          </button>
        )}
        {isEditing && (
          <button onClick={handleCancel} disabled={isUpdating}>
            Cancel
          </button>
        )}
        <button onClick={() => onDeleteTask(task.id)} disabled={isUpdating}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
