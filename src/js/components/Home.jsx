import React, { useState, useEffect } from "react";
import "../../styles/index.css";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const username = "alejandrovir";
  const API_URL = "https://playground.4geeks.com/todo";

  const createUser = async () => {
    try {
      await fetch(`${API_URL}/users/${username}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  
  const getTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/users/${username}`);

      if (!response.ok) {
        await createUser();
        return getTodos();
      }

      const data = await response.json();
      setTodos(data.todos);
    } catch (error) {
      console.log(error);
    }
  };

  
  const addTask = async (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      try {
        const response = await fetch(`${API_URL}/todos/${username}`, {
          method: "POST",
          body: JSON.stringify({
            label: input,
            done: false,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) throw new Error("Error al añadir tarea");

        setInput("");
        getTodos();
      } catch (error) {
        console.log(error);
      }
    }
  };

  
  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
      });

      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="container">
      <h1>todos</h1>

      <input
        type="text"
        placeholder="¿Qué necesitas hacer?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addTask}
      />

      <ul>
        {todos.length === 0 ? (
          <p>No hay tareas, añadir tareas</p>
        ) : (
          todos.map((task) => (
            <li key={task.id} className="task">
              {task.label}
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                ❌
              </button>
            </li>
          ))
        )}
      </ul>

      <p className="counter">
        {todos.length} tarea{todos.length !== 1 && "s"}
      </p>
    </div>
  );
};

export default Home;