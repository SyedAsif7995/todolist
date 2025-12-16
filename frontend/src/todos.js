import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './todo.css';
const API_URL = "http://localhost:3001";
function Todos() {
    const navigate=useNavigate();
  const [todos, setTodos] = useState([]);
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get(`${API_URL}/todos`);
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!subject || !status) return;

    await axios.post(`${API_URL}/todos`, {
      subject,
      status,
    });

    setSubject("");
    setStatus("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/todos/${id}`);
    fetchTodos();
  };

  return (
    <div className="main-card">
      <h2>Todo List</h2>

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        placeholder="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.subject} --- {todo.status}
            <button onClick={() => deleteTodo(todo.id)}> Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={()=>navigate("/")}>Home</button>
    </div>
  );
}

export default Todos;
