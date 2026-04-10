import React from "react";
import "../EdukreLanding.css";
import { Plus, Star, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

// HERO GRID IMAGES
import studyImg from "../Images/PAFF_062117_strategicstudying.jpg";
import techImg from "../Images/images.jpg";
import growImg from "../Images/download.jpg";

const EdukreLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">

      {/* ================= NAVBAR ================= */}
      <nav className="landing-navbar container">
        <div className="logo">Edukre</div>


        {/* CENTER NAV ITEMS */}
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">What We Offer</a>
          <a href="#about">About</a>
        </div>

        {/* ✅ REGISTER BUTTON (UPDATED) */}
        <button
          className="btn-register"
          onClick={() => navigate("/Register")} // ⭐ CAPITAL R
        >
          Register
        </button>

      </nav>

      {/* ================= HERO ================= */}
      <main id="home" className="hero container">

        <div className="hero-content">
          <h1 className="hero-title">Connect. Learn. Grow.</h1>

          <p className="hero-subtitle">
            Learning is not just individual progress — it is the power of minds
            moving forward together.
          </p>

          <div className="stats-row">
            <div className="stat-card">
              <div className="icon-box">
                <TrendingUp size={20} />
              </div>

              <span className="stat-label">Learning Progress</span>

              <div className="progress-dots">
                <span className="dot-fill"></span>
                <span className="dot-fill"></span>
                <span className="dot-fill"></span>
                <span className="dot-fill"></span>
                <span className="dot-fill"></span>
              </div>

              <span className="stat-number">80%</span>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero-visuals">
          <div className="circle-wrapper">

            <button className="center-plus">
              <Plus size={24} strokeWidth={3} />
            </button>

            <div className="circle-grid">
              <div className="piece top-left">
                <img src={studyImg} alt="" />
              </div>

              <div className="piece top-right">
                <div className="abstract-shape-1"></div>
                <div className="abstract-shape-2"></div>
              </div>

              <div className="piece bottom-left">
                <img src={techImg} alt="" />
              </div>

              <div className="piece bottom-right">
                <img src={growImg} alt="" />
              </div>
            </div>

            <div className="sparkles">
              <Star size={16} fill="black" />
              <Star size={12} fill="black" />
              <Star size={10} fill="black" />
            </div>

          </div>
        </div>
      </main>

      {/* ================= ABOUT ================= */}
      <section id="about" className="container about-wrapper">
        <div className="about-card">
          <h2 className="about-title">About Edukre</h2>

          <p className="about-text">
            Edukre is a collaborative learning platform designed to connect
            students with the right study partners.
          </p>

          <p className="about-text">
            Our mission is to simplify group formation and enable meaningful collaboration.
          </p>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="services-section container">
        <h2 className="services-title">What We Offer</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>AI Study Network</h3>
            <p>Match with learners having similar goals.</p>
          </div>

          <div className="service-card">
            <h3>Guided Mentorship</h3>
            <p>Stay focused with mentor guidance.</p>
          </div>

          <div className="service-card">
            <h3>Team Learning Spaces</h3>
            <p>Grow together with collaboration.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EdukreLanding;