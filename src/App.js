import { useState } from 'react';
import Task from './Task';
import Form from './Form';
import './App.css';

function App() {

  let [tasks, setTasks] = useState([
    {
      text: "Выучить JavaScript",
      done: false
    },
    {
      text: "Познакомиться с React",
      done: false
    },
    {
      text: "Устроиться на работу",
      done: false
    }
  ]);

  let addTask = text => {
    let newTask = [...tasks, { text, done: false }];
    setTasks(newTask);
  };

  let toggleTask = index => {
    let newTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, done: !task.done };
      }
      return task;
    });

    setTasks(newTasks);
  };

  let deleteTask = index => {
    let newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="App">
      
      <h1 className="title">Список задач</h1>

      <div className="task-list">
        {
          tasks.map((task, index) => (
            <Task
              key={index}
              task={task}
              index={index}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))
        }

        <Form addTask={addTask} />
      </div>
    </div>
  );
}

export default App;