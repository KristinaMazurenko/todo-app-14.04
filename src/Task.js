function Task(props) {
  let { task, index, toggleTask, deleteTask } = props;

  return (
    <div className="task">
      <span
        className="task-text"
        style={{
          textDecoration: task.done ? "line-through" : "none"
        }}
      >
        {task.text}
      </span>

      <div className="task-buttons">
        <button onClick={() => toggleTask(index)}>
          ✔
        </button>

        <button onClick={() => deleteTask(index)}>
          ❌
        </button>
      </div>
    </div>
  );
}

export default Task;