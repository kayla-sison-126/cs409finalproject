import { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { searchUsers, followUser, unfollowUser } from "../postApi";
import ProfilePhotoDefaultSm from "./svgs/ProfilePhotoDefaultSm.jsx";
import "../styles/FindFriends.css";

// Search panel for following people (one-way), shown from the feed header.
// onChange is called after a follow/unfollow so the feed can reload.
export default function FindFriends({ onChange }) {
  const { user, setUser } = useAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const following = new Set((user?.friends || []).map(String));

  // Search as the user types (short delay so we don't send a request per keystroke).
  useEffect(() => {
    let ignore = false;
    const t = setTimeout(() => {
      searchUsers(query.trim())
        .then((users) => {
          if (!ignore) {
            setResults(users.filter((u) => u._id !== user?._id));
            setError("");
          }
        })
        .catch((e) => !ignore && setError(e.message || "Could not search users."));
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(t);
    };
  }, [query, user?._id]);

  const toggleFollow = async (id) => {
    const isFollowing = following.has(id);
    setBusyId(id);
    setError("");
    try {
      if (isFollowing) await unfollowUser(id);
      else await followUser(id);
      setUser((u) => ({
        ...u,
        friends: isFollowing
          ? u.friends.filter((f) => String(f) !== id)
          : [...u.friends, id],
      }));
      onChange?.();
    } catch (e) {
      setError(e.message || "Could not update who you follow.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="find-friends">
      <input
        type="search"
        className="find-friends-input"
        placeholder="search by username"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search users by username"
        autoFocus
      />
      {error && <p role="alert" className="find-friends-error">{error}</p>}
      {!error && results.length === 0 && (
        <p className="find-friends-empty">No users found.</p>
      )}
      <ul className="find-friends-list">
        {results.map((u) => {
          const isFollowing = following.has(u._id);
          return (
            <li key={u._id} className="find-friends-row">
              <ProfilePhotoDefaultSm />
              <div className="find-friends-names">
                <p className="find-friends-handle">@{u.username}</p>
                {u.name && <p className="find-friends-name">{u.name}</p>}
              </div>
              <button
                type="button"
                className={`follow-btn ${isFollowing ? "following" : ""}`}
                onClick={() => toggleFollow(u._id)}
                disabled={busyId === u._id}
                aria-pressed={isFollowing}
              >
                {isFollowing ? "following" : "follow"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
