import { useEffect, useState } from "react";
import Post from "./Post";
import CommentsPanel from "./CommentsPanel";
import { getPosts, toggleLike } from "../postApi";

// One user's posts (newest first), with likes and the comments popup, e.g. for a profile page.
export default function UserPosts({ userId }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openPostId, setOpenPostId] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    getPosts({ scope: "user", userId })
      .then((data) => !ignore && setPosts(data))
      .catch((e) => !ignore && setError(e.message || "Could not load your updates."))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [userId]);

  const updatePost = (id, changes) =>
    setPosts((prev) => prev.map((p) => (p._id === id ? { ...p, ...changes } : p)));

  const handleLike = async (id) => {
    const post = posts.find((p) => p._id === id);
    if (!post) return;
    // update the UI immediately, then sync with the server
    updatePost(id, {
      likedByMe: !post.likedByMe,
      likeCount: post.likeCount + (post.likedByMe ? -1 : 1),
    });
    try {
      const { liked, likeCount } = await toggleLike(id);
      updatePost(id, { likedByMe: liked, likeCount });
    } catch {
      updatePost(id, { likedByMe: post.likedByMe, likeCount: post.likeCount });
    }
  };

  const handleCommentAdded = (id) => {
    const post = posts.find((p) => p._id === id);
    if (post) updatePost(id, { commentCount: post.commentCount + 1 });
  };

  const openPost = posts.find((p) => p._id === openPostId);

  if (loading) return <p>Loading your updates…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (posts.length === 0) return <p>No updates yet — add something to your shelf!</p>;

  return (
    <>
      {posts.map((p) => (
        <Post key={p._id} post={p} onLike={handleLike} onOpenComments={setOpenPostId} />
      ))}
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
