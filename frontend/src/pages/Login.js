import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import API from "../api"; 
import "../App.css";

function Login() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    console.log("API URL:", API.defaults.baseURL);

    try {
     
      const res = await API.post(
  "/auth/login",
  {
    email: form.email,
    password: form.password
  },
  {
    headers: {
      "Content-Type": "application/json"
    }
  }
);

      
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/profile");
      window.location.reload();

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return(

  <div className="register-page">

    <div className="register-wrapper">

      {/* LEFT SIDE */}
      <div className="register-left">

        <h2>Login</h2>

        <p className="subtitle">
          Welcome back! Continue your learning journey
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <FaEnvelope className="icon"/>
            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <FaLock className="icon"/>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>

      {/* RIGHT SIDE (UNCHANGED) */}
      <div className="register-right">

        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
        <div className="shape shape5"></div>

        <img
          src={require("../Images/illustration.png")}
          alt="illustration"
          className="register-image"
        />

        <div className="floating-card card1">
          Collaborate. Learn. Succeed.
        </div>

        <div className="floating-card card2">
          Your data, your rules
        </div>

      </div>

    </div>

  </div>

  );
}

export default Login;