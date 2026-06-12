import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks"
      );
      setTasks(res.data);
    } catch {
      alert("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`
    );
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Task Manager</h1>

      <Link to="/add">
        <button>Add Task</button>
      </Link>

      {tasks.map((task) => (
        <div key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>

          <Link to={`/edit/${task._id}`}>
            <button>Edit</button>
          </Link>

          <button
            onClick={() => deleteTask(task._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;