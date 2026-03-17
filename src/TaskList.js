import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  const toggleStatus = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status =
      updatedTasks[index].status === "done" ? "not done" : "done";
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h1>Employee Task Management</h1>

      {tasks.map((task, index) => (
        <div key={index}>
          <h3>{task.name}</h3>
          <p>Status: {task.status}</p>
          <button onClick={() => toggleStatus(index)}>
            Toggle Status
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default TaskList;