import ProfilePhotoDefaultMd from "./svgs/ProfilePhotoDefaultMd.jsx";
import LikeUnliked from "./svgs/LikeUnliked.jsx";
import CommentIcon from "./svgs/CommentIcon.jsx";
import BookmarkUnbookmarked from "./svgs/BookmarkUnbookmarked.jsx";
import Exit from "./svgs/Exit.jsx";
import SampleImg from "../assets/sampleImg.jpg";
import Comment from "./Comment.jsx";
import "../styles/PostOverlay.css";

export default function PostOverlay() {
  return (
    <>
      <div className="postoverlay">
        <div className="postoverlay-card">
          <div className="post-exit">
            <Exit />
          </div>
          <div className="post-body">
            <div className="post-left">
              <div className="post-header">
                <ProfilePhotoDefaultMd />
                <p className="handle-text">@loremipsum</p>
              </div>
              <div className="post-body">
                <div className="post-body-left">
                  <p>Name added a new product to their shelf!</p>
                  <p className="post-product-name">
                    Stila Stay All Day® Waterproof Liquid Eye Liner
                  </p>
                  <p>Category: Eye</p>
                  <p>Shade: intense black (jet black)</p>

                  <div className="post-interactions">
                    <div className="post-likes">
                      <LikeUnliked />
                      <p className="num-likes">4</p>
                    </div>
                    <div className="post-comments">
                      <CommentIcon />
                      <p className="num-comments">2</p>
                    </div>
                    <BookmarkUnbookmarked />
                  </div>
                </div>
              </div>
            </div>

            <div className="post-right">
              <div className="product-img">
                <img src={SampleImg} style={{ width: "175px" }} />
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
            <Comment />
            <Comment />
            <Comment />
            <div className="type-comment">
              <input className="comment-input" type="text" placeholder="type a comment here..." />
              <p className="comment-postbtn">post comment</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
