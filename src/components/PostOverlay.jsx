import { useEffect, useState } from "react";
import ProfilePhotoDefaultMd from "./svgs/ProfilePhotoDefaultMd.jsx";
import LikeUnliked from "./svgs/LikeUnliked.jsx";
import LikeLiked from "./svgs/LikeLiked.jsx";
import CommentIcon from "./svgs/CommentIcon.jsx";
import BookmarkUnbookmarked from "./svgs/BookmarkUnbookmarked.jsx";
import Exit from "./svgs/Exit.jsx";
import SampleImg from "../assets/sample_img.jpg";
import Comment from "./Comment.jsx";
import { getComments, addComment } from "../postApi";
import "../styles/PostOverlay.css";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

export default function PostOverlay({ post, onClose, onLike, onCommentAdded }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const { type, product, shade, caption } = post;
  const author = post.author || { username: "deleted user" };
  const showImg = product.image && !imgFailed;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getComments(post._id)
      .then((data) => !cancelled && setComments(data))
      .catch((e) => !cancelled && setError(e.message || "Could not load comments."))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [post._id]);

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
    <div className="postoverlay" onClick={onClose}>
      <div
        className="postoverlay-card"
        role="dialog"
        aria-modal="true"
        aria-label="Post and comments"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="post-exit" onClick={onClose} aria-label="Close">
          <Exit />
        </button>

        <div className="post-body">
          <div className="post-left">
            <div className="post-header">
              <ProfilePhotoDefaultMd />
              <p className="handle-text">@{author.username}</p>
            </div>
            <div className="post-body">
              <div className="post-body-left">
                <p>
                  {author.name || author.username} added a new product to their {type}!
                </p>
                <p className="post-product-name">Product Name: {product.name}</p>
                <p>Category: {cap(product.category)}</p>
                {shade?.name && <p>Shade: {shade.name}</p>}
                {caption && <p className="post-caption">Caption: {caption}</p>}

                <div className="post-interactions">
                  <button
                    type="button"
                    className="post-likes"
                    onClick={() => onLike(post._id)}
                    aria-label={post.likedByMe ? "Unlike" : "Like"}
                    aria-pressed={post.likedByMe}
                  >
                    {post.likedByMe ? <LikeLiked /> : <LikeUnliked />}
                    <p className="num-likes">{post.likeCount}</p>
                  </button>
                  <div className="post-comments">
                    <CommentIcon />
                    <p className="num-comments">{post.commentCount}</p>
                  </div>
                  <BookmarkUnbookmarked />
                </div>
              </div>
            </div>
          </div>

          <div className="post-right">
            <div className="product-img">
              {showImg ? (
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: "175px" }}
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <img src={SampleImg} alt="" style={{ width: "175px", opacity: 0.5 }} />
              )}
            </div>
          </div>
        </div>

        <div className="post-commentsection">
          <svg
            className="divisor"
            width="555"
            height="1"
            viewBox="0 0 998 1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line y1="0.5" x2="998" y2="0.5" stroke="black" />
          </svg>

          <p className="commentsection-header">Comments</p>

          {loading && <p>Loading comments…</p>}
          {!loading && !error && comments.length === 0 && (
            <p>No comments yet. Be the first!</p>
          )}
          {comments.map((c) => (
            <Comment key={c._id} comment={c} />
          ))}
          {error && <p role="alert">{error}</p>}

          <form className="type-comment" onSubmit={submit}>
            <input
              className="comment-input"
              type="text"
              placeholder="type a comment here..."
              aria-label="Write a comment"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
            />
            <button
              type="submit"
              className="comment-postbtn"
              disabled={!text.trim() || sending}
            >
              {sending ? "posting…" : "post comment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}