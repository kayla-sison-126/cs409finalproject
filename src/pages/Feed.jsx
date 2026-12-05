import Post from "../components/Post";
import Filter from "../components/svgs/Filter.jsx";
import "../styles/Feed.css";
import PostOverlay from "../components/PostOverlay"

export default function Feed() {
  return (
    <>
      <div className="feed-content">
        {/* <PostOverlay /> */}
        <div className="yourfeed-header">
          <div className="yourfeed-title">
            <p id="yourfeed-your">your&nbsp;</p>
            <p id="yourfeed-feed">feed</p>
          </div>
          <div className="filter-btn">
            <Filter />
            <p className="filter-btn-text">filter</p>
          </div>
        </div>
        <div className="yourfeed-body">
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
        </div>
      </div>
    </>
  );
}
