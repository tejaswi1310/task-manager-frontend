import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const submitHandler = async (e) => {
  e.preventDefault();

  console.log("Form Submitted");

  try {
    const res = await axios.post(
      "http://localhost:5000/api/tasks",
      {
        title,
        description,
      }
    );

    console.log(res.data);

    navigate("/");
  } catch (error) {
    console.error(error);
    alert("Error creating task");
  }
};

  return (
    <form onSubmit={submitHandler}>
      <h1>Add Task</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default AddTask;