import React, { useEffect, useState } from 'react';
import service from './service.js';

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const todos = await service.getTasks();
    setTodos(todos);
  }

  async function createTodo(e) {
    e.preventDefault();
    await service.addTask(newTodo);
    setNewTodo("");// מנקה את תיבת הטקסט
    await getTodos();// מרענן את הרשימה
  }

  async function updateTodo(id, isComplete) {
    await service.setCompleted(id, isComplete);
    await getTodos();
  }

  async function deleteTodo(id) {
    await service.deleteTask(id);
    await getTodos();
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "400px", margin: "50px auto", textAlign: "center", border: "1px solid #ccc", padding: "20px", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <h1 style={{ color: "#333" }}>רשימת המשימות שלי 📝</h1>

      <form onSubmit={createTodo} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
          placeholder="מה צריך לעשות היום?"
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
        />
        <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          הוסף
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => {
          return (
            <li key={todo.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f9f9f9", padding: "10px", marginBottom: "5px", borderRadius: "5px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <input 
                  type="checkbox" 
                  checked={todo.isComplete} 
                  onChange={(e) => updateTodo(todo.id, e.target.checked)} 
                />
                <span style={{ textDecoration: todo.isComplete ? "line-through" : "none", color: todo.isComplete ? "#999" : "#000" }}>
                  {todo.name}
                </span>
              </div>
              <button onClick={() => deleteTodo(todo.id)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "16px" }}>
                🗑️
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;