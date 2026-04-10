import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import API from "../api"; // ✅ IMPORTANT
import "../Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
    terms: false
  });

  const [errors, setErrors] = useState({});

  // ================= INPUT =================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // ================= VALIDATION =================
  const validate = () => {
    let newErrors = {};

    if (!/^[A-Z]/.test(form.name)) {
      newErrors.name = "Name must start with a capital letter";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!/^(?=.*[0-9]).{6,}$/.test(form.password)) {
      newErrors.password = "Password must contain number & 6+ characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!form.terms) {
      newErrors.terms = "Accept terms & conditions";
    }

    return newErrors;
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) return;

    try {
      // ✅ CALL BACKEND API
      const res = await API.post("/auth/register", {
        name: form.name,
        email: form.email.toLowerCase(),
        password: form.password
      });

      alert("Registered Successfully 🎉");

      // 👉 go to login page
      navigate("/login");

    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="register-page">
      <div className="register-wrapper">

        {/* LEFT SIDE */}
        <div className="register-left">
          <h2>Register</h2>
          <p className="subtitle">
            Join Edukre and find your perfect study group
          </p>

          <form className="register-form" onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="input-group">
              <FaUser className="icon" />
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <p className="error-text">{errors.name}</p>}

            {/* EMAIL */}
            <div className="input-group">
              <FaEnvelope className="icon" />
              <input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <p className="error-text">{errors.email}</p>}

            {/* PASSWORD */}
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <p className="error-text">{errors.password}</p>}

            {/* CONFIRM PASSWORD */}
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && (
              <p className="error-text">{errors.confirmPassword}</p>
            )}

            {/* ROLE */}
            <div className="role-select">
              <label>
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={form.role === "student"}
                  onChange={handleChange}
                />
                Student
              </label>

              <label>
                <input
                  type="radio"
                  name="role"
                  value="mentor"
                  checked={form.role === "mentor"}
                  onChange={handleChange}
                />
                Mentor
              </label>
            </div>

            {/* TERMS */}
            <div className="terms">
              <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
              />
              Accept Terms & Conditions
            </div>
            {errors.terms && <p className="error-text">{errors.terms}</p>}

            {/* BUTTON */}
            <button type="submit">Create Account</button>

            {/* LOGIN */}
            <p className="login-link">
              Already have an account?
              <span onClick={() => navigate("/login")}> Login</span>
            </p>

          </form>
        </div>

        {/* RIGHT SIDE */}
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
            Your study network awaits.
          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;