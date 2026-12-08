import { useEffect, useState } from "react";
import ProfilePhotoDefaultSm from "./svgs/ProfilePhotoDefaultSm.jsx";
import LikeUnliked from "./svgs/LikeUnliked.jsx";
import LikeLiked from "./svgs/LikeLiked.jsx";
import CommentIcon from "./svgs/CommentIcon.jsx";
import SampleImg from "../assets/sample_img.jpg";
import { getComments, addComment } from "../postApi";
import "../styles/CommentsPanel.css";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

export default function CommentsPanel({ post, onClose, onLike, onCommentAdded }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const { author, type, product, shade, caption } = post;
  const showImg = product.image && !imgFailed;

  useEffect(() => {
    setLoading(true);
    setError("");
    getComments(post._id)
      .then(setComments)
      .catch((e) => setError(e.message || "Could not load comments."))
      .finally(() => setLoading(false));
  }, [post._id]);

  // close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim() || sending) return;
    setSending(true);
    setError("");
    try {
      const c = await addComment(post._id, text);
      setComments((prev) => [...prev, c]);
      setText("");
      onCommentAdded(post._id);
    } catch (err) {
      setError(err.message || "Could not post your comment.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="cp-overlay" onClick={onClose}>
      <div
        className="cp-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Post and comments"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="cp-close" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="cp-top">
          <div className="cp-top-left">
            <div className="cp-author">
              <span className="cp-avatar cp-avatar-lg"><ProfilePhotoDefaultSm /></span>
              <span className="cp-handle">@{author.username}</span>
            </div>

            <p className="cp-line">
              <strong>{author.name || author.username}</strong> added a new product to their {type}!
            </p>
            <p className="cp-product">Product Name: {product.name}</p>
            <p className="cp-shade">Category: {cap(product.category)}</p>
            {shade?.name && <p className="cp-shade">Shade: {shade.name}</p>}
            {caption && <p className="cp-caption">Caption: {caption}</p>}

            <div className="cp-stats">
              <button
                type="button"
                className="cp-stat"
                onClick={() => onLike(post._id)}
                aria-label={post.likedByMe ? "Unlike" : "Like"}
                aria-pressed={post.likedByMe}
              >
                {post.likedByMe ? <LikeLiked /> : <LikeUnliked />}
                <span>{post.likeCount}</span>
              </button>
              <span className="cp-stat" aria-label={`${post.commentCount} comments`}>
                <CommentIcon />
                <span>{post.commentCount}</span>
              </span>
            </div>
          </div>

          <div className="cp-image">
            {showImg ? (
              <img src={product.image} alt={product.name} onError={() => setImgFailed(true)} />
            ) : (
              <>
                <img src={SampleImg} alt="" className="cp-image-fallback" />
                <p className="cp-image-unavailable">image not available</p>
              </>
            )}
          </div>
        </div>

        <hr className="cp-divider" />

        <h3 className="cp-heading">Comments</h3>

        <div className="cp-list">
          {loading && <p className="cp-note">Loading comments…</p>}
          {!loading && comments.length === 0 && !error && (
            <p className="cp-note">No comments yet. Be the first!</p>
          )}
          {comments.map((c) => (
            <div className="cp-comment" key={c._id}>
              <span className="cp-avatar"><ProfilePhotoDefaultSm /></span>
              <p>
                <span className="cp-comment-user">{c.author.username}</span> {c.text}
              </p>
            </div>
          ))}
        </div>

        {error && <p className="cp-error" role="alert">{error}</p>}

        <form className="cp-form" onSubmit={submit}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="type a comment here ..."
            aria-label="Write a comment"
            maxLength={500}
          />
          <button type="submit" disabled={!text.trim() || sending}>
            {sending ? "posting…" : "post comment"}
          </button>
        </form>
      </div>
    </div>
  );
}