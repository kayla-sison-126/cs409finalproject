import { useEffect, useState } from "react";
import Post from "../components/Post";
import CommentsPanel from "../components/CommentsPanel";
import FindFriends from "../components/FindFriends";
import Filter from "../components/svgs/Filter.jsx";
import { getPosts, toggleLike } from "../postApi";
import "../styles/Feed.css";
import PostOverlay from "../components/PostOverlay"

const CATEGORIES = ["eye", "lip", "face", "nails"];
const TYPES = ["shelf", "wishlist"];

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ category: "", type: "" });
  const [showFilters, setShowFilters] = useState(false);
  const [openPostId, setOpenPostId] = useState(null);
  const [showFindFriends, setShowFindFriends] = useState(false);
  // bumped after a follow/unfollow so the feed reloads with that person's posts
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");
    getPosts(filters)
      .then(setPosts)
      .catch((e) => setError(e.message || "Could not load your feed."))
      .finally(() => setLoading(false));
  }, [filters, reloadKey]);

  const updatePost = (id, changes) =>
    setPosts((prev) => prev.map((p) => (p._id === id ? { ...p, ...changes } : p)));

  const handleLike = async (id) => {
    const post = posts.find((p) => p._id === id);
    if (!post) return;
    // update the UI immediately
    updatePost(id, {
      likedByMe: !post.likedByMe,
      likeCount: post.likeCount + (post.likedByMe ? -1 : 1),
    });
    try {
      const { liked, likeCount } = await toggleLike(id);
      updatePost(id, { likedByMe: liked, likeCount });
    } catch {
      // revert if the request failed
      updatePost(id, { likedByMe: post.likedByMe, likeCount: post.likeCount });
    }
  };

  const handleCommentAdded = (id) => {
    const post = posts.find((p) => p._id === id);
    if (post) updatePost(id, { commentCount: post.commentCount + 1 });
  };

  const toggleFilter = (key, value) =>
    setFilters((f) => ({ ...f, [key]: f[key] === value ? "" : value }));

  const hasFilters = filters.category || filters.type;
  const openPost = posts.find((p) => p._id === openPostId);

  return (
    <>
      <div className="feed-content">
        {/* <PostOverlay /> */}
        <div className="yourfeed-header">
          <div className="yourfeed-title">
            <p id="yourfeed-your">your&nbsp;</p>
            <p id="yourfeed-feed">feed</p>
          </div>
          <div className="yourfeed-actions">
            <button
              type="button"
              className="filter-btn add-friends-btn"
              aria-expanded={showFindFriends}
              onClick={() => setShowFindFriends((s) => !s)}
            >
              <p className="filter-btn-text">
                {showFindFriends ? "close" : "+ add friends"}
              </p>
            </button>
            {/* <div
              className="filter-btn"
              role="button"
              tabIndex={0}
              aria-expanded={showFilters}
              onClick={() => setShowFilters((s) => !s)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setShowFilters((s) => !s)}
            >
              <Filter />
              <p className="filter-btn-text">filter</p>
            </div> */}
          </div>
        </div>

        {showFindFriends && (
          <FindFriends onChange={() => setReloadKey((k) => k + 1)} />
        )}

        {showFilters && (
          <div className="feed-filters">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`feed-chip ${filters.category === c ? "selected" : ""}`}
                onClick={() => toggleFilter("category", c)}
              >
                {c}
              </button>
            ))}
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                className={`feed-chip ${filters.type === t ? "selected" : ""}`}
                onClick={() => toggleFilter("type", t)}
              >
                {t}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                className="feed-chip"
                onClick={() => setFilters({ category: "", type: "" })}
              >
                clear
              </button>
            )}
          </div>
        )}

        <div className="yourfeed-body">
          {loading && <p>Loading your feed…</p>}
          {!loading && error && <p role="alert">{error}</p>}
          {!loading && !error && posts.length === 0 && (
            <p>
              {hasFilters
                ? "No posts match these filters."
                : "No posts yet — add something to your shelf!"}
            </p>
          )}
          {!loading &&
            !error &&
            posts.map((p) => (
              <Post
                key={p._id}
                post={p}
                onLike={handleLike}
                onOpenComments={setOpenPostId}
              />
            ))}
        </div>
      </div>

      {openPost && (
        <CommentsPanel
          post={openPost}
          onClose={() => setOpenPostId(null)}
          onLike={handleLike}
          onCommentAdded={handleCommentAdded}
        />
      )}
    </>
  );
}