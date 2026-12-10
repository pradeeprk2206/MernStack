
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import "./TaskDetails.css";

function TaskDetails() {

  const location = useLocation();
  const navigate = useNavigate();

  const selectedUser = location.state || {};

  const [users, setUsers] = useState([]);

  const [task, setTask] = useState({
    title: "",
    description: "",
    assignedTo: selectedUser.userId || "",
    priority: "Medium",
    dueDate: ""
  });

  const fetchUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await API.get("/api/users/getUsers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const response = await API.post(
        "/api/tasks/assign",
        task,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(response.data.message);

      navigate("/admin/tasks");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Task assignment failed"
      );
    }
  };

  return (
    <div className="task-details-container">

      <h2>Assign Task</h2>

      <form onSubmit={handleSubmit}>

        <label>Task Title</label>

        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />

        <label>Description</label>

        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder="Enter task description"
          required
        />

        <label>Assign To</label>

        <select
          name="assignedTo"
          value={task.assignedTo}
          onChange={handleChange}
          required
        >
          <option value="">Select User</option>

          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} - {user.email}
            </option>
          ))}

        </select>

        <label>Priority</label>

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Due Date</label>

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Assign Task
        </button>

      </form>

    </div>
  );
}

export default TaskDetails;
