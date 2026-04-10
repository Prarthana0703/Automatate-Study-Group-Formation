import React, { useEffect, useState } from "react";
import "./Groups.css";
import API from "../api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [myGroups, setMyGroups] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchMyGroups = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ No token found");
        return;
      }

      const res = await API.get("/dashboard/my", {
        headers: {
          Authorization: `Bearer ${token}`   // ✅ FIXED
        }
      });

      console.log("GROUPS:", res.data);
      setMyGroups(res.data);

    } catch (err) {
      console.log("❌ ERROR:", err);
    }
  };

  useEffect(() => {
    fetchMyGroups();
  }, []);

  return (
    <div className="groups-dashboard dashboard-page">

      <div className="sidebar">
        <h2 className="logo">Edukre</h2>
        <p className="username">{user?.name || "User"}</p>

        <ul className="nav-links">
          <li onClick={() => navigate("/groups")}>Groups</li>
          <li className="active">Dashboard</li>
        </ul>
      </div>

      <div className="groups-main">
        <h1>📊 My Study Groups</h1>

        <div className="card">
          <div className="group-grid">

            {myGroups.length === 0 ? (
              <p className="empty">No groups joined yet</p>
            ) : (
              myGroups.map((g) => (
                <div key={g._id} className="group-card">
                  <div className="group-top">
                    <h3>{g.name}</h3>
                  </div>

                  <p>{g.description}</p>

                  <p className="members">
                    Members: {g.members?.length || 0}
                  </p>
                </div>
              ))
            )}

          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;