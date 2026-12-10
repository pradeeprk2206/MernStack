import { useCallback, useEffect, useState } from "react";
import API from "../../components/api";
import "./AdminTasks.css";

const emptyTask = {
  title: "",
  description: "",
  assignedTo: "",
  priority: "Medium",
  status: "Pending",
  dueDate: ""
};

function getAuthConfig() {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please sign in to manage tasks.");
  }

  return { headers: { Authorization: `Bearer ${token}` } };
}

function getErrorMessage(error) {
  return error.response?.data?.message || error.message || "Unable to complete the task request.";
}

function AdminTasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setError("");

    try {
      const config = getAuthConfig();
      const [taskResponse, userResponse] = await Promise.all([
        API.get("/api/tasks/all", config),
        API.get("/api/users/getUsers", config)
      ]);

      setTasks(taskResponse.data);
      setUsers(userResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChange = (event) => {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value
    }));
  };

  const resetForm = () => {
    setForm(emptyTask);
    setEditingTaskId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const config = getAuthConfig();

      if (editingTaskId) {
        await API.put(`/api/tasks/${editingTaskId}`, form, config);
      } else {
        await API.post("/api/tasks/assign", form, config);
      }

      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const editTask = (task) => {
    setEditingTaskId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo?._id || task.assignedTo || "",
      priority: task.priority,
      status: task.status,
      dueDate: new Date(task.dueDate).toISOString().slice(0, 10)
    });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Delete this task? This action cannot be undone.")) {
      return;
    }

    setError("");

    try {
      await API.delete(`/api/tasks/${taskId}`, getAuthConfig());
      setTasks((currentTasks) => currentTasks.filter((task) => task._id !== taskId));

      if (editingTaskId === taskId) {
        resetForm();
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return (
    <main className="admin-tasks">
      <header className="admin-tasks__header">
        <div>
          <p className="admin-tasks__eyebrow">Task management</p>
          <h1>Tasks</h1>
          <p>Create, review, update, and remove assigned tasks.</p>
        </div>
        <button
          className="admin-tasks__new-button"
          type="button"
          onClick={() => {
            resetForm();
            document.getElementById("task-form")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Create task
        </button>
      </header>

      {error && <p className="admin-tasks__error" role="alert">{error}</p>}

      <section className="admin-tasks__form-section" aria-labelledby="task-form-heading">
        <h2 id="task-form-heading">{editingTaskId ? "Edit task" : "Create a task"}</h2>
        <form id="task-form" className="admin-tasks__form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
            />
          </label>

          <div className="admin-tasks__form-row">
            <label>
              Assign to
              <select
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                required
              >
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Priority
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </label>

            <label>
              Due date
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="admin-tasks__form-actions">
            <button type="submit" disabled={saving || users.length === 0}>
              {saving ? "Saving..." : editingTaskId ? "Save changes" : "Create task"}
            </button>
            {editingTaskId && (
              <button type="button" className="admin-tasks__cancel-button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-tasks__list-section" aria-labelledby="task-list-heading">
        <div className="admin-tasks__list-heading">
          <h2 id="task-list-heading">All tasks</h2>
          <span>{tasks.length}</span>
        </div>

        {loading ? (
          <p className="admin-tasks__empty">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="admin-tasks__empty">No tasks yet. Create one to get started.</p>
        ) : (
          <div className="admin-tasks__table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Assigned to</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task._id}>
                    <td>
                      <strong>{task.title}</strong>
                      <span className="admin-tasks__description">{task.description}</span>
                    </td>
                    <td>{task.assignedTo?.name || "Unknown user"}</td>
                    <td>{task.priority}</td>
                    <td>{task.status}</td>
                    <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                    <td className="admin-tasks__actions">
                      <button type="button" onClick={() => editTask(task)}>Edit</button>
                      <button
                        type="button"
                        className="admin-tasks__delete-button"
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminTasks;
