import React, { useState } from "react";
import "./list.css";

const List = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    // Logic to add a new task
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
    console.log(`Task added: ${newTask}`);

    // This could be replaced with a modal or input field to enter the task
  };

  return (
    <div className="list">
      <h2>Todo List</h2>
      <div className="todo-input">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task"
        />
        <button className="add-todo" onClick={handleAddTask}>
          Add task
        </button>
      </div>
      <ul>
        {tasks.map((task, idx) => (
          <li key={idx}>{task}</li>
        ))}
      </ul>
    </div>
  );
};

export default List;
