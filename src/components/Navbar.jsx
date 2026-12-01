import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <p>TEMP NAV LINKS for development</p>
      <Link to="/">Default/Feed</Link>
      <Link to="/feed">Feed</Link>
      <Link to="/your-shelf">Your Shelf</Link>
      <Link to="/your-wishlist">Your Wishlist</Link>
      <Link to="/your-profile">Your Profile</Link>
    </>
  );
}
