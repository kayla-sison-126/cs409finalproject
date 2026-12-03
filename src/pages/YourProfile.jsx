import ProfilePhotoDefaultLg from "../components/svgs/ProfilePhotoDefaultLg.jsx";
import ProfilePhotoDefaultSm from "../components/svgs/ProfilePhotoDefaultSm.jsx";
import LikeUnliked from "../components/svgs/LikeUnliked.jsx";
import Comment from "../components/svgs/Comment.jsx";
import BookmarkUnbookmarked from "../components/svgs/BookmarkUnbookmarked.jsx";
import SampleImg from "../assets/sampleImg.jpg";
import "../styles/YourProfile.css";

export default function YourProfile() {
  return (
    <>
      <div className="yourprofile-content">
        <div className="yourprofile-content-left">
          <div className="profile-card">
            <div className="profile-card-photo">
              <ProfilePhotoDefaultLg />
            </div>
            <p className="profile-card-handle">@loremipsum</p>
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
          </div>
        </div>

        <div className="yourprofile-content-right">
          <div className="yourprofile-header">
            <p id="yourupdates-your">your&nbsp;</p>
            <p id="yourupdates-updates">updates</p>
          </div>
          <div className="your-posts">
            <div className="post">
              <div className="post-left">
                <div className="post-header">
                  <ProfilePhotoDefaultSm />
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
                  <img src={SampleImg} style={{ width: "175px" }} />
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
