import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { api } from "../api";
import ProfilePhotoDefaultLg from "../components/svgs/ProfilePhotoDefaultLg.jsx";
import Post from "../components/Post";
import "../styles/YourProfile.css";

export default function YourProfile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ productCount: 0, friendCount: 0 });
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/users/${user._id}`)
      .then(setCounts)
      .catch(() => {});
  }, [user._id]);

  const handleSave = async () => {
    setError("");
    try {
      const updated = await api("/users/me", {
        method: "PUT",
        body: { name, bio },
      });
      setUser(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <div className="yourprofile-content">
        <div className="yourprofile-content-left">
          <div className="profile-card">
            <div className="profile-card-photo">
              <ProfilePhotoDefaultLg />
            </div>
            <p className="profile-card-handle">@{user.username}</p>

            {editing ? (
              <form
                className="profile-edit-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSave();
                }}
              >
                <label className="profile-edit-label" htmlFor="profile-name">
                  name
                </label>
                <input
                  id="profile-name"
                  className="profile-edit-input"
                  value={name}
                  maxLength={50}
                  placeholder="your name"
                  onChange={(e) => setName(e.target.value)}
                />

                <label className="profile-edit-label" htmlFor="profile-bio">
                  bio
                </label>
                <textarea
                  id="profile-bio"
                  className="profile-edit-textarea"
                  value={bio}
                  maxLength={300}
                  rows={5}
                  placeholder="tell us about yourself..."
                  onChange={(e) => setBio(e.target.value)}
                />
                <p className="profile-edit-count">{bio.length}/300</p>

                {error && (
                  <p className="profile-edit-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="profile-edit-actions">
                  <button
                    type="submit"
                    className="profile-btn profile-btn-primary"
                  >
                    save
                  </button>
                  <button
                    type="button"
                    className="profile-btn profile-btn-secondary"
                    onClick={() => {
                      setEditing(false);
                      setName(user.name);
                      setBio(user.bio);
                      setError("");
                    }}
                  >
                    cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p className="profile-card-name">
                  {user.name || "Add your name"}
                </p>
                <p className="profile-card-bio">{user.bio || "Add a bio"}</p>
                <div className="profile-counts">
                  <p className="profile-card-friends">
                    {counts.friendCount} <br /> Friends
                  </p>
                  <p className="profile-card-products">
                    {counts.productCount} <br /> Products
                  </p>
                </div>
                <button
                  type="button"
                  className="profile-btn profile-btn-secondary"
                  onClick={() => navigate("/your-wishlist")}
                >
                  View Your Wish List
                </button>
                <button
                  type="button"
                  className="profile-btn profile-btn-secondary"
                  onClick={() => setEditing(true)}
                >
                  Edit Profile
                </button>
                <button
                  type="button"
                  className="profile-btn profile-btn-primary"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </>
            )}
          </div>
        </div>

        <div className="yourprofile-content-right">
          <div className="yourprofile-header">
            <p id="yourupdates-your">your&nbsp;</p>
            <p id="yourupdates-updates">updates</p>
          </div>
          <div className="your-posts">
            {/* temp */}
            <Post />
            <Post />
            <Post />
          </div>
        </div>
      </div>
    </>
  );
}
