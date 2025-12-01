import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import userService from "../services/userService";
import Sidebar from "../components/Sidebar";
import "../styles/Profile.css";
import {
  FaUser,
  FaBriefcase,
  FaIdCard,
  FaExclamationTriangle,
  FaEdit,
  FaSave,
  FaCheck,
} from "react-icons/fa";

function Profile() {
  const [activeTab, setActiveTab] = useState("personal");
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    companyName: "",
    website: "",
    skills: []
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) {
        setLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setProfileData({
            name: userData.name || "",
            email: userData.email || "",
            phone: userData.phone || "",
            location: userData.location || "",
            companyName: userData.companyName || "",
            website: userData.website || "",
            skills: userData.skills || []
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillsChange = (e) => {
    const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(s => s);
    setProfileData(prev => ({
      ...prev,
      skills: skillsArray
    }));
  };

  const handleSave = async () => {
    if (!auth.currentUser) return;

    setIsSaving(true);
    try {
      await userService.updateUserProfile(auth.currentUser.uid, {
        name: profileData.name,
        phone: profileData.phone,
        location: profileData.location,
        companyName: profileData.companyName,
        website: profileData.website,
        skills: profileData.skills
      });

      setIsSaving(false);
      setIsSuccess(true);
      setSaveMessage("Profile updated successfully!");
      setIsEditing(false);

      setTimeout(() => {
        setIsSuccess(false);
        setSaveMessage("");
      }, 3000);
    } catch (error) {
      console.error("Error saving profile:", error);
      setIsSaving(false);
      setSaveMessage("Error saving profile. Please try again.");
      setTimeout(() => setSaveMessage(""), 3000);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <Sidebar />
        <div className="profile-container">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Sidebar />

      <div className="profile-container">
        <div className="profile-header">
          <h2 className="page-title">Profile</h2>
        </div>

        {saveMessage && (
          <div className={`save-message ${saveMessage.includes('Error') ? 'error' : 'success'}`}>
            {saveMessage}
          </div>
        )}

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "personal" ? "active" : ""}`}
            onClick={() => setActiveTab("personal")}
          >
            <FaUser /> Personal Info
          </button>
          <button
            className={`tab-btn ${activeTab === "professional" ? "active" : ""}`}
            onClick={() => setActiveTab("professional")}
          >
            <FaBriefcase /> Professional
          </button>
          <button
            className={`tab-btn ${activeTab === "license" ? "active" : ""}`}
            onClick={() => setActiveTab("license")}
          >
            <FaIdCard /> License & KYC
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === "personal" && (
            <div className="tab-panel">
              <h3>Personal Information</h3>
              <p>Update your personal details and contact information</p>

              <div className="profile-section">
                <div className="info-grid">
                  <div>
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label>Email Address</label>
                    <input
                      type="text"
                      value={profileData.email}
                      disabled
                      title="Email cannot be changed"
                    />
                  </div>
                  <div>
                    <label>Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={profileData.location}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>


              <div className="profile-actions">
                {!isEditing ? (
                  <button className="profile-action-btn edit" onClick={() => setIsEditing(true)}>
                    <FaEdit /> Edit Profile
                  </button>
                ) : (
                  <button
                    className={`profile-action-btn submit ${isSuccess ? 'success' : ''}`}
                    onClick={handleSave}
                    disabled={isSaving || isSuccess}
                  >
                    {isSaving ? (
                      <div className="loading-spinner-small"></div>
                    ) : isSuccess ? (
                      <>
                        <FaCheck /> Submitted Successfully
                      </>
                    ) : (
                      <>
                        Submit
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === "professional" && (
            <div className="tab-panel">
              <h3>Professional Information</h3>
              <p>Manage your business details and skills</p>

              <div className="info-grid">
                <div>
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={profileData.companyName}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <label>Website (Optional)</label>
                  <input
                    type="text"
                    name="website"
                    value={profileData.website}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              <h4 className="sub-heading">Skills & Expertise</h4>
              {isEditing ? (
                <div>
                  <input
                    type="text"
                    placeholder="Enter skills separated by commas (e.g., React, Node.js, Firebase)"
                    value={profileData.skills.join(', ')}
                    onChange={handleSkillsChange}
                    className="skills-input"
                  />
                </div>
              ) : (
                <div className="skills">
                  {profileData.skills.length > 0 ? (
                    profileData.skills.map((skill, idx) => (
                      <span key={idx}>{skill}</span>
                    ))
                  ) : (
                    <span>No skills listed</span>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "license" && (
            <div className="tab-panel">
              <h3>License & KYC</h3>
              <div className="coming-soon-section">
                <FaExclamationTriangle className="coming-soon-icon" />
                <h4>Coming Soon</h4>
                <p>License and KYC verification features will be available soon.</p>
                <p>You'll be able to upload and manage your vendor license and KYC documents here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div >
  );
}

export default Profile;
