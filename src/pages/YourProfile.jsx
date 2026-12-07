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
            <p className="profile-card-name">Name Surname</p>
            <p className="profile-card-bio">
              This is a text box for the user's bio. lorem ipsum dolor sit amet
              consectetur adipiscing elit voluptatum elit et deleniti
            </p>
            <div className="profile-counts">
              <p className="profile-card-friends">
                ## <br /> Friends
              </p>
              <p className="profile-card-products">
                ## <br /> Products
              </p>
            </div>
            <p className="profile-card-wishlist">View Your Wish List</p>
            <p className="profile-card-logout">Log Out</p>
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
