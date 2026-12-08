import { useState } from "react";
import ProfilePhotoDefaultMd from "./svgs/ProfilePhotoDefaultMd.jsx";
import LikeUnliked from "./svgs/LikeUnliked.jsx";
import LikeLiked from "./svgs/LikeLiked.jsx";
import CommentIcon from "./svgs/CommentIcon.jsx";
import BookmarkUnbookmarked from "./svgs/BookmarkUnbookmarked.jsx";
import SampleImg from "../assets/sample_img.jpg";
import "../styles/Post.css";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

export default function Post({ post, onLike, onOpenComments }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (!post) return null;

  const { author, type, product, shade, caption } = post;
  const showImg = product.image && !imgFailed;

  return (
    <div className="post">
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
              <button
                type="button"
                className="post-comments"
                onClick={() => onOpenComments(post._id)}
                aria-label="View comments"
              >
                <CommentIcon />
                <p className="num-comments">{post.commentCount}</p>
              </button>
              {/* <BookmarkUnbookmarked /> */}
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
            <div className="img-unavailable">
              <img src={SampleImg} alt="" style={{ width: "175px", opacity: 0.5 }} />
              <p className="img-unavailable-text">image not available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}