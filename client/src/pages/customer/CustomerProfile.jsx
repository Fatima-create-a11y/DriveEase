
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Edit3,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import "./CustomerProfile.css";

function CustomerProfile() {
  const { user } = useAuth();

  const currentUser = user || JSON.parse(
    localStorage.getItem("driveEaseDemoUser") || "null"
  );

  const PROFILE_STORAGE_KEY = currentUser?.email
    ? `driveease_customer_profile_${currentUser.email.toLowerCase()}`
    : "driveease_customer_profile_guest";

  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem(PROFILE_STORAGE_KEY) || "{}"
      );

      return {
        name: savedProfile.name || currentUser?.name || "",
        email: currentUser?.email || "",
        phone: savedProfile.phone || currentUser?.phone || "",
        address: savedProfile.address || "",
        avatar: savedProfile.avatar || "",
      };
    } catch {
      return {
        name: currentUser?.name || "",
        email: currentUser?.email || "",
        phone: currentUser?.phone || "",
        address: "",
        avatar: "",
      };
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        avatar: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();

    const updatedProfile = {
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      address: profile.address.trim(),
      avatar: profile.avatar,
    };

    if (!updatedProfile.name) {
      setMessage("Customer name cannot be empty.");
      return;
    }

    localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(updatedProfile)
    );

    setProfile((previous) => ({
      ...previous,
      ...updatedProfile,
    }));

    setIsEditing(false);
    setMessage("Profile updated successfully!");
  };

  const handleCancel = () => {
    const savedProfile = JSON.parse(
      localStorage.getItem(PROFILE_STORAGE_KEY) || "{}"
    );

    setProfile({
      name: savedProfile.name || currentUser?.name || "",
      email: currentUser?.email || "",
      phone: savedProfile.phone || currentUser?.phone || "",
      address: savedProfile.address || "",
      avatar: savedProfile.avatar || "",
    });

    setIsEditing(false);
    setMessage("");
  };

  return (
    <div className="customer-profile">
      <div className="profile-heading">
        <div>
          <p className="overview-eyebrow">ACCOUNT SETTINGS</p>
          <h2>My Profile</h2>
          <p>Manage your personal information and contact details.</p>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-cover">
          <div className="profile-avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Customer profile" />
            ) : (
              <UserRound size={42} />
            )}

            {isEditing && (
              <label
                className="profile-camera-button"
                title="Upload profile picture"
              >
                <Camera size={17} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>

          <div className="profile-cover-text">
            <h3>{profile.name || "Customer"}</h3>
            <p>DriveEase Customer</p>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSave}>
          <div className="profile-form-heading">
            <h3>Personal Information</h3>

            {!isEditing && (
              <button
                type="button"
                className="profile-edit-button"
                onClick={() => {
                  setIsEditing(true);
                  setMessage("");
                }}
              >
                <Edit3 size={16} />
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-fields">
            <div className="profile-field">
              <label htmlFor="profile-name">Full Name</label>
              <div className="profile-input-wrapper">
                <UserRound size={18} />
                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">Email Address</label>
              <div className="profile-input-wrapper">
                <Mail size={18} />
                <input
                  id="profile-email"
                  type="email"
                  value={profile.email}
                  disabled
                />
              </div>
              <small>Email cannot be changed in the current demo.</small>
            </div>

            <div className="profile-field">
              <label htmlFor="profile-phone">Phone Number</label>
              <div className="profile-input-wrapper">
                <Phone size={18} />
                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="profile-field profile-address-field">
              <label htmlFor="profile-address">Address</label>
              <div className="profile-input-wrapper">
                <MapPin size={18} />
                <textarea
                  id="profile-address"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your address"
                  rows="3"
                />
              </div>
            </div>
          </div>

          {message && (
            <p className="profile-feedback" role="status">
              {message}
            </p>
          )}

          {isEditing && (
            <div className="profile-form-actions">
              <button
                type="button"
                className="profile-cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button type="submit" className="profile-save-button">
                <Save size={17} />
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default CustomerProfile;
