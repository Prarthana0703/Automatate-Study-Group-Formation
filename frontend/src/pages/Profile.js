import React, { useState, useEffect, useRef } from 'react';
import { User, Clock, Target, Code, CheckCircle, Plus } from 'lucide-react';
import '../Profile.css';

const Profile = () => {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(null);

  const [profile, setProfile] = useState({
    name: "",
    branch: "",
    college: "",
    year: "",
    selectedStyles: [],
    availability: {},
    skills: []
  });

  const [completion, setCompletion] = useState(0);

  // ✅ LOAD PROFILE FROM LOCAL STORAGE
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("userProfile"));
    if (savedProfile) {
      setProfile(savedProfile);
      setProfileImage(savedProfile.image || null);
    } else {
      // default values
      setProfile({
        name: "Prarthana Sakhare",
        branch: "Computer Science",
        college: "VIT Vellore",
        year: "M.Tech 1st Year",
        selectedStyles: ['coding'],
        availability: {},
        skills: [
          { name: 'Data Structures', level: 'Intermediate' },
          { name: 'AI and ML', level: 'Intermediate' },
          { name: 'Web Development', level: 'Intermediate' }
        ]
      });
    }
  }, []);

  
  useEffect(() => {
    let score = 0;
    if (profile.name) score += 20;
    if (profile.branch) score += 20;
    if (profile.college) score += 20;
    if (Object.keys(profile.availability).length > 0) score += 20;
    if (profile.skills.length > 0) score += 20;
    setCompletion(score);
  }, [profile]);

  
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleEditPhoto = () => {
    fileInputRef.current.click();
  };

  // ✅ SAVE PROFILE
const handleSaveProfile = () => {
  const profileData = {
    ...profile,
    image: profileImage
  };

  localStorage.setItem("userProfile", JSON.stringify(profileData));

  alert("Profile Saved!");

  // 🔥 Redirect to Groups page
  window.location.href = "/Groups";
};

  // ✅ SKILLS
  const addSkill = () => {
    const newSkillName = prompt("Enter skill name:");
    if (newSkillName) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, { name: newSkillName, level: 'Beginner' }]
      }));
    }
  };

  const updateSkillLevel = (index, newLevel) => {
    const updatedSkills = [...profile.skills];
    updatedSkills[index].level = newLevel;
    setProfile(prev => ({ ...prev, skills: updatedSkills }));
  };

  // ✅ STUDY STYLE
  const toggleStyle = (id) => {
    setProfile(prev => ({
      ...prev,
      selectedStyles: prev.selectedStyles.includes(id)
        ? prev.selectedStyles.filter(s => s !== id)
        : [...prev.selectedStyles, id]
    }));
  };

  // ✅ AVAILABILITY
  const toggleSlot = (day, slot) => {
    const key = `${day}-${slot}`;
    setProfile(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [key]: !prev.availability[key]
      }
    }));
  };

  return (
    <div className="profile-container">

      <div className="profile-header">
        <h1 className="title">My Profile</h1>

        <div className="completion-card">
          <div className="completion-info">
            <span>Profile Completion</span>
            <span className="percentage">{completion}%</span>
          </div>

          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${completion}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="profile-grid">

        {/* BASIC INFO */}
        <div className="profile-card">
          <h3 className="card-title"><User size={20} /> Basic Info</h3>

          <div className="avatar-section">
            <div className="avatar-placeholder">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="profile-img" />
              ) : (
                profile.name?.charAt(0) || "U"
              )}
            </div>

            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept="image/*"
              onChange={handleImageChange}
            />

            <button className="edit-photo-btn" onClick={handleEditPhoto}>
              Edit Photo
            </button>
          </div>

          <div className="input-group">
            <label>Full Name</label>
            <input
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />

            <label>Branch</label>
            <input
              value={profile.branch}
              onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
            />

            <label>College</label>
            <input
              value={profile.college}
              onChange={(e) => setProfile({ ...profile, college: e.target.value })}
            />
          </div>
        </div>

        {/* SKILLS */}
        <div className="profile-card">
          <h3 className="card-title"><Code size={20} /> Skills & Level</h3>

          {profile.skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <span>{skill.name}</span>

              <select
                value={skill.level}
                onChange={(e) => updateSkillLevel(index, e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          ))}

          <button className="add-skill-btn" onClick={addSkill}>
            <Plus size={16} /> Add Skill
          </button>
        </div>

        {/* AVAILABILITY */}
        <div className="profile-card">
          <h3 className="card-title"><Clock size={20} /> Availability</h3>

          <div className="availability-grid">
            <div></div>

            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
              <div key={d} className="day-label">{d}</div>
            ))}

            {['Morning', 'Evening'].map(time => (
              <React.Fragment key={time}>
                <div className="time-label">{time}</div>

                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`slot-cell ${profile.availability[`${i}-${time}`] ? 'selected' : ''}`}
                    onClick={() => toggleSlot(i, time)}
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* STUDY STYLE */}
        <div className="profile-card">
          <h3 className="card-title"><Target size={20} /> Study Style</h3>

          <div className="styles-container">
            {[
              { id: 'coding', label: 'Coding' },
              { id: 'theory', label: 'Theory' },
              { id: 'discussion', label: 'Peer Talk' }
            ].map(style => (
              <button
                key={style.id}
                onClick={() => toggleStyle(style.id)}
                className={`style-tag ${profile.selectedStyles.includes(style.id) ? 'active' : ''}`}
              >
                {style.label}
              </button>
            ))}
          </div>

          <button className="save-btn" onClick={handleSaveProfile}>
            <CheckCircle size={18} /> Save Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;