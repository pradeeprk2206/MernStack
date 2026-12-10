
import { useCallback, useEffect, useState } from "react";
import API from "../components/api";
import "./TaskPage.css";

function TaskPage() {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await API.get("/api/tasks/my-tasks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const updateStatus = async (taskId, status) => {
    try {
      const token = localStorage.getItem("token");
      await API.put(
        `/api/tasks/update/${taskId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === taskId
            ? { ...task, status }
            : task
        )
      );

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update task"
      );
    }
  };

  if (loading) {
    return <h3>Loading tasks...</h3>;
  }

  return (
    <div className="task-page">

      <h2>My Assigned Tasks</h2>

      <div className="task-list">

        {tasks.length === 0 ? (
          <p>No tasks assigned yet.</p>
        ) : (

          tasks.map((task) => (

            <div className="task-card" key={task._id}>

              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                <strong>Assigned By:</strong>{" "}
                {task.assignedBy?.name || "Admin"}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {task.priority}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {new Date(task.dueDate).toLocaleDateString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {task.status}
              </p>

              <label>Update Status</label>

              <select
                value={task.status}
                onChange={(e) =>
                  updateStatus(task._id, e.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default TaskPage;
