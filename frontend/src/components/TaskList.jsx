import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onEditTaskTitle,
  isUpdating,
}) {
  if (!tasks.length) {
    return <p className="empty-state">No tasks yet</p>;
  }

  return (
    <ul className="task-list">
      {[...tasks].reverse().map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          onEditTaskTitle={onEditTaskTitle}
          isUpdating={isUpdating}
        />
      ))}
    </ul>
  );
}

export default TaskList;
