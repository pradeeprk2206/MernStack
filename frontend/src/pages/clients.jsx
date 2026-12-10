import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Clients() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await API.get("/api/users/getUsers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        requestError.message ||
        "Unable to load users"
      );
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <main className="clients-page">
      <h1>Clients</h1>
      {error && <p role="alert">{error}</p>}
      <div className="user-cards">
        {users.map((user) => (
          <article key={user._id} className="user-card">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <button
              type="button"
              onClick={() =>
                navigate("/admin/task-details", {
                  state: {
                    userId: user._id,
                    userName: user.name
                  }
                })
              }
            >
              Assign Task
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Clients;