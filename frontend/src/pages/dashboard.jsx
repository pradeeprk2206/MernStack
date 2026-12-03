import { useEffect, useState } from "react";
import API from "../components/api";

function Dashboard() {
  const [user, setUser] = useState(" ");

  useEffect(() => {
    const getUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await API.get("/api/users/getuserbyid", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data.success === true) {
          setUser(response.data.data);
        }
      } catch (err) {
        console.log(err.response.data );
      }
    };
    getUser();
  }, []);

  return (
    <div className="dashboard-page">
      <h1>My Dashboard</h1>
        <div className="user-card">
          <h2>Welcome, {user.name}</h2>
          <div>User ID: {user._id}</div>
          <div>Name: {user.name}</div>
          <div>Email: {user.email}</div>
          <div>Age: {user.age}</div>
          <div>Role: {user.role}</div>
        </div>
    </div>
  );
}

export default Dashboard;