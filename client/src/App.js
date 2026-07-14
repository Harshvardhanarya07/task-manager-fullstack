import React, { useEffect, useState } from "react";

import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const API = "http://127.0.0.1:5000/api/tasks";

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    axios
      .get(API)
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  };

  const addTask = () => {
    if (!title.trim()) return;

    axios.post(API, { title }).then((res) => {
      setTasks([...tasks, res.data]);
      setTitle("");
    });
  };

  const deleteTask = (id) => {
    axios.delete(`${API}/${id}`).then(() => {
      setTasks(tasks.filter((t) => t._id !== id));
    });
  };

  const toggleTask = (id) => {
    axios.put(`${API}/${id}`).then((res) => {
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    });
  };

  const updateTask = (id) => {
    axios
      .put(`${API}/${id}`, {
        title: editText,
      })
      .then((res) => {
        setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
        setEditId(null);
        setEditText("");
      });
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className="task-item">
            {editId === task._id ? (
              <>
                <input
                  type="text"
                  placeholder="Enter Task"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      addTask();
                    }
                  }}
                />

                <div className="buttons">
                  <button
                    className="save-btn"
                    onClick={() => updateTask(task._id)}
                  >
                    Save
                  </button>
                </div>
              </>
            ) : (
              <>
                <span
                  className={`task-title ${task.completed ? "completed" : ""}`}
                  onClick={() => toggleTask(task._id)}
                >
                  {task.title}
                </span>

                <div className="buttons">
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => {
                      setEditId(task._id);
                      setEditText(task.title);
                    }}
                  >
                    Edit
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
