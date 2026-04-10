
import React, { useState, useEffect } from "react";
import "./Groups.css";
import API from "../api";
import { useNavigate } from "react-router-dom";

const GroupsPage = () => {
  const [goal, setGoal] = useState("");
  const [aiResults, setAiResults] = useState([]);
  const [groups, setGroups] = useState([]);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  
  const fetchGroups = async () => {
    try {
      const res = await API.get("/groups");
      setGroups(res.data);
    } catch (err) {
      console.log(err);
    }
  };
const handleRecommend = async () => {
  try {
    
    if (!goal.trim()) {
      alert("Please enter a goal first");
      return;
    }

    
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user.id) {
      alert("User not logged in");
      return;
    }

    
    const res = await API.post("/recommend", {
      userId: user.id,
      goal: goal,
    });

    console.log("AI RESPONSE:", res.data);

    
    setAiResults(res.data);

  } catch (err) {
    console.log(err);
  }
};
  
  const joinGroup = async (groupId) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user || !user.id) {
        alert("User not logged in");
        return;
      }

      const res = await API.post(`/dashboard/join/${groupId}`, {
        userId: user._id,
      });

      alert(res.data);
    } catch (err) {
      console.log(err);
      alert("Error joining group");
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  return (
    <div className="groups-dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">Edukre</h2>
        <p className="username">{user?.name}</p>

        <ul className="nav-links">
          <li className="active">Groups</li>
          <li onClick={() => navigate("/dashboard")}>
            Dashboard
          </li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="groups-main">

        <h1>Study Groups</h1>

        <div className="card groups-header">
          <input
            placeholder="Enter your goal..."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />

          <div className="header-actions">
            <button className="create-btn" onClick={handleRecommend}>
              🤖 GET AI RECOMMENDATIONS
            </button>
          </div>
        </div>

        {/* AI */}
        <div className="card">
          <h2> RECOMMENDED GROUPS </h2>

          <div className="group-grid">
            {aiResults.length === 0 ? (
              <p className="empty">No recommendations yet</p>
            ) : (
              aiResults.map((item, i) => (
                <div key={i} className="group-card">

                  <div className="group-top">
                    <h3>{item.group.name}</h3>
                    <span className="match-badge high">
                      {(item.score * 100).toFixed(0)}%
                    </span>
                  </div>

                  <p>{item.group.description}</p>

                  <button
                    className="join-btn"
                    onClick={() => joinGroup(item.group._id)}
                  >
                    Join Group
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ALL GROUPS */}
        <div className="card">
          <h2>All Groups</h2>

          <div className="group-grid">
            {groups.map((group) => (
              <div key={group._id} className="group-card">

                <div className="group-top">
                  <h3>{group.name}</h3>
                </div>

                <p><b>Description:</b> {group.description}</p>

                <p className="members">
                  Members: {group.members?.length || 0}
                </p>

                <button
                  className="join-btn"
                  onClick={() => joinGroup(group._id)}
                >
                  Join Group
                </button>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default GroupsPage;