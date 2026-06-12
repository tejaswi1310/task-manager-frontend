import { useState, useEffect } from "react";
import axios from "axios";
import {
  useParams,
  useNavigate,
} from "react-router-dom";

function EditTask() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  useEffect(() => {
    axios
      .get(
        `http://localhost:5000/api/tasks/${id}`
      )
      .then((res) => {
        setTitle(res.data.title);
        setDescription(
          res.data.description
        );
      });
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      {
        title,
        description,
      }
    );

    navigate("/");
  };

  return (
    <form onSubmit={submitHandler}>
      <h1>Edit Task</h1>

      <input
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <br />

      <textarea
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br />

      <button type="submit">
        Update Task
      </button>
    </form>
  );
}

export default EditTask;