import "./profileSettings.css";
import { useEffect, useState } from "react";
import { CiMail, CiLock } from "react-icons/ci";

import DeleteAccountPopUp from "../components/HostPages/AccountPopUps/DeletePopUp.jsx";
import ChangeEmailPopUp from "../components/HostPages/AccountPopUps/ChangeEmail.jsx";
import ChangePasswordPopUp from "../components/HostPages/AccountPopUps/ChangePassword.jsx";

const ProfileSettings = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-host";
    document.head.appendChild(link);

    return () => {
      const existing = document.getElementById("bootstrap-host");
      if (existing) existing.remove();
    };
  }, []);

  // Generate a random avatar unconditionally every time the page loads
  const getRandomAvatar = () => {
    return "https://avatar.iran.liara.run/public";
  };

  const dummyData = {
    firstName: "",
    lastName: "",
    preferredName: "",
    username: "",
    email: "",
    phoneNumber: "",
    status: "",
    password: "",
    profilePic: getRandomAvatar(),
  };

  const [formData, setFormData] = useState(dummyData);
  const [backEndData, setBackEndData] = useState(dummyData);
  const [editMode, setEditMode] = useState(false);
  const [isChangeEmail, setIsChangeEmail] = useState(false);
  const [isChangePassword, setIsChangePassword] = useState(false);
  const [isDeleteAccount, setIsDeleteAccount] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE;

  // Fetch profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/users/profile`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch profile");
        const data = await res.json();

        const randomAvatar = getRandomAvatar();

        setFormData({
          firstName: data.first_name,
          lastName: data.last_name,
          preferredName: data.preferred_name,
          username: data.username,
          email: data.email,
          phoneNumber: data.phone_number || "",
          status: data.status,
          password: "",
          profilePic: randomAvatar,
        });

        setBackEndData({
          firstName: data.first_name,
          lastName: data.last_name,
          preferredName: data.preferred_name,
          username: data.username,
          email: data.email,
          phoneNumber: data.phone_number || "",
          status: data.status,
          password: "",
          profilePic: randomAvatar,
        });
      } catch (err) {
        console.error(err);
        console.error("Error loading profile");
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Profile picture change
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // Cancel edits
  const cancelClick = () => setFormData(backEndData);

  // Save edits to backend
  const saveClick = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/users/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          status: "Active",
        }),
      });

      if (!res.ok) throw new Error("Failed to save profile");

      setBackEndData(formData);
      setEditMode(false);
    } catch (err) {
      console.error("Error saving profile:", err);
      console.error("Error saving profile");
    }
  };

  // Pop-up actions
  const deleteAccountFunc = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/users/profile`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete account");


      // Now redirecting to login page after deletion
      window.location.href = "/login";

    } catch (err) {
      console.error("Error deleting account:", err);
      console.error("Error deleting account");
    } finally {
      setIsDeleteAccount(false); // close popup
    }
  };


  const changeEmailFunc = (newEmail) => {
    setFormData({ ...formData, email: newEmail });
    setBackEndData({ ...backEndData, email: newEmail });
    setIsChangeEmail(false);
  };


  const changePasswordFunc = (newPassword) => {
    setFormData({ ...formData, password: newPassword });
    setBackEndData({ ...backEndData, password: newPassword });
    setIsChangePassword(false);
  };

  // Render
  return (
    <>
      {isDeleteAccount && (
        <DeleteAccountPopUp
          turnOffFunc={() => setIsDeleteAccount(false)}
          deleteFunc={deleteAccountFunc}
        />
      )}
      {isChangeEmail && (
        <ChangeEmailPopUp
          turnOffFunc={() => setIsChangeEmail(false)}
          saveFunc={changeEmailFunc}
        />
      )}
      {isChangePassword && (
        <ChangePasswordPopUp
          turnOffFunc={() => setIsChangePassword(false)}
          saveFunc={changePasswordFunc}
          beforePassword={formData.password}
        />
      )}

      <div className="profile-container bootstrap-scope">
        {/* Profile picture and name */}
        <div className="row justify-content-between align-items-center">
          <div className="col-auto">
            <div className="row justify-content-center">
              <div className="col-auto">
                <div className="profile-pic-wrapper">
                  <img
                    className="profile-image"
                    src={formData.profilePic}
                    alt="profile"
                  />
                  {editMode && <div className="hover-overlay">Change Photo</div>}
                  {editMode && (
                    <input
                      type="file"
                      accept="image/*"
                      className="file-input"
                      onChange={handleProfilePicChange}
                    />
                  )}
                </div>
              </div>
              <div className="col-auto align-self-center text-center">
                <h1>{formData.firstName} {formData.lastName}</h1>
                <h4>{formData.username}</h4>
              </div>
            </div>
          </div>
          <div className="col-auto">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setEditMode(!editMode);
                cancelClick();
              }}
              style={{ width: "100px" }}
            >
              {!editMode ? "Edit" : "Cancel"}
            </button>
          </div>
        </div>

        {/* Form inputs */}
        <div className="col justify-content-center" style={{ paddingLeft: "30px", paddingRight: "30px" }}>
          <h1>Profile Details</h1>

          {/* First and Last Name */}
          <div className="row mt-3">
            <div className="col">
              <label className="form-label">First Name</label>
              <input
                type="text"
                className="form-control"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>
            <div className="col">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                className="form-control"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>
          </div>

          {/* Preferred Name and Username */}
          <div className="row mt-3">
            <div className="col">
              <label className="form-label">Preferred Name</label>
              <input
                type="text"
                className="form-control"
                name="preferredName"
                value={formData.preferredName}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>
            <div className="col">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                name="username"
                value={formData.username}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>
          </div>

          {/* Phone and Status */}
          <div className="row mt-3">
            <div className="col">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-control"
                placeholder="123-456-7890"
                aria-label="Phone number"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => {
                  let value = e.target.value;

                  // Remove all non-digits
                  value = value.replace(/\D/g, "");

                  // Limit to 10 digits
                  value = value.slice(0, 10);

                  // Apply formatting: 123-456-7890
                  if (value.length > 6) {
                    value = value.slice(0, 3) + "-" + value.slice(3, 6) + "-" + value.slice(6);
                  } else if (value.length > 3) {
                    value = value.slice(0, 3) + "-" + value.slice(3);
                  }

                  handleChange({
                    target: { name: "phoneNumber", value }
                  });
                }}
                disabled={!editMode}
                maxLength={12}
              />
            </div>

            <div className="col">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                aria-label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={!editMode}
              >
                <option value="none">None</option>
                <option value="host">Host</option>
                <option value="guest">Guest</option>
                <option value="host/guest">Host/Guest</option>
              </select>
            </div>
          </div>

          {/* Email & Password */}
          <div className="row mt-3">
            <div className="col">
              <label className="form-label">Email</label>
              <input
                type="text"
                className="form-control"
                value={formData.email}
                disabled
              />
              <button
                className="btn btn-light mt-2"
                disabled={!editMode}
                onClick={() => setIsChangeEmail(true)}
              >
                Change Email
              </button>
            </div>
            <div className="col">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={formData.password}
                disabled
              />
              <button
                className="btn btn-light mt-2"
                disabled={!editMode}
                onClick={() => setIsChangePassword(true)}
              >
                Change Password
              </button>
            </div>
          </div>

          {/* Save / Delete */}
          <div className="d-flex flex-column align-items-end mt-4">
            <button
              type="button"
              className="btn btn-info mb-2"
              disabled={!editMode}
              onClick={saveClick}
            >
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={!editMode}
              onClick={() => setIsDeleteAccount(true)}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileSettings;
