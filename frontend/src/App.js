import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import EdukreLanding from "./pages/EdukreLanding";
import Groups from "./pages/Groups";

import "./Register.css";

function App() {
  return (
    <Router>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<EdukreLanding />} />

        {/* Auth */}
        <Route path="/register" element={<Register />} /> {/* ✅ FIX lowercase */}
        <Route path="/login" element={<Login />} />

        {/* Main Pages */}
        <Route path="/groups" element={<Groups />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Fallback */}
        <Route path="*" element={<EdukreLanding />} />

      </Routes>
    </Router>
  );
}

export default App;