import ProfilePhotoDefaultSm from "./svgs/ProfilePhotoDefaultSm.jsx";
import LikeUnliked from "./svgs/LikeUnliked.jsx";
import Comment from "./svgs/Comment.jsx";
import BookmarkUnbookmarked from "./svgs/BookmarkUnbookmarked.jsx";
import SampleImg from "../assets/sampleImg.jpg";
import "../styles/Post.css";

export default function Post() {
  return (
    <div className="post">
      <div className="post-left">
        <div className="post-header">
          <ProfilePhotoDefaultSm />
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
                <Comment />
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
  );
}
