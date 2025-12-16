import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to Task Reminder and Storer</h1>
        <p>Click on the button to view and add the status of the tasks</p>
        <button onClick={() => navigate("/todos")}>
          Open Tasks
        </button>
      </div>
    </div>
  );
}

export default Home;
