import ProfilePhotoDefault from "../components/svgs/ProfilePhotoDefault.jsx";
import LikeUnliked from "../components/svgs/LikeUnliked.jsx";
import Comment from "../components/svgs/Comment.jsx";
import BookmarkUnbookmarked from "../components/svgs/BookmarkUnbookmarked.jsx";
import SampleImg from "../assets/sampleImg.jpg"

export default function YourProfile() {
  return (
    <>
      <div className="content">
        <div className="content-left">
          <div className="profile-photo">
            <ProfilePhotoDefault />
          </div>
          <p>@loremipsum</p>
          <p>Name Surname</p>
          <p>
            This is a text box for the user's bio. lorem ipsum dolor sit amet
            consectetur adipiscing elit voluptatum elit et deleniti
          </p>
          <p>## Friends</p>
          <p>## Products</p>
          <p>View Your Wish List</p>
        </div>

        <div className="content-right">
          <p>your updates</p>
          <div className="your-posts">
            <div className="post">
              <div className="post-left">
                <div className="post-header">
                  <ProfilePhotoDefault />
                  <p>@loremipsum</p>
                </div>
                <div className="post-body">
                  <p>Name added a new product to their shelf!</p>
                  <p>Stila Stay All Day® Waterproof Liquid Eye Liner</p>
                  <p>Shade: intense black (jet black)</p>
                </div>
                <div className="post-footer">
                  <div className="likes">
                    <LikeUnliked />
                    <p>4</p>
                  </div>
                  <div className="comments">
                    <Comment />
                    <p>2</p>
                  </div>
                </div>

              </div>
              <div className="post-right">
                <div className="product-img">
                  <img src={SampleImg} style={{ width: "175px" }}/>
                </div>
                <BookmarkUnbookmarked />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
