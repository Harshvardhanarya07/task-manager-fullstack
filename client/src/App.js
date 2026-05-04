import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const API = "http://localhost:5000/api/tasks";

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
    <div style={{ textAlign: "center" }}>
      <h1>Task Manager</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li key={task._id} style={{ margin: "10px" }}>
            {editId === task._id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => updateTask(task._id)}>Save</button>
              </>
            ) : (
              <span
                onClick={() => toggleTask(task._id)}
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                {task.title}
              </span>
            )}

            <button onClick={() => deleteTask(task._id)}>Delete</button>

            <button
              onClick={() => {
                setEditId(task._id);
                setEditText(task.title);
              }}
              style={{ marginLeft: "5px" }}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
