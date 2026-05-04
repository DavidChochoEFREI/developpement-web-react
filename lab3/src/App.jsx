import { useState } from "react";
import TaskInput from "./components/TaskInput";

function App() {
  const [tasks , setTasks] = useState ([]);

  const addTask = (text) => {
    const newTask = { 
      id: Date.now(), // ID unique basé sur le timestamp
      text,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div className="container">
      <h1>Ma Todo List </h1>
      <TaskInput onAddTask ={addTask} />
      <ul id="todolist">{tasks.map((task) => (
        <li key={task.id} className="task-item">
          {task.text}
        </li>
      ))}</ul >
    </div >
  );
}

export default App;