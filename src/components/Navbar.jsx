import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import Logo from "./svgs/Logo";
import "../styles/Navbar.css";

const LINKS = [
  { to: "/your-shelf", label: "shelf" },
  { to: "/feed", label: "feed" },
  { to: "/your-wishlist", label: "wishlist" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, loading } = useAuth();

  return (
    <header className="navbar">
      <Link to={user ? "/feed" : "/login"} className="navbar-logo">
        <Logo />
      </Link>

      {!loading && user && (
        <>
          <nav className="navbar-links" aria-label="Main">
            {LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => {
                  // "/" also shows the feed, so highlight the feed tab there too
                  const active =
                    isActive || (to === "/feed" && pathname === "/");
                  return `navbar-link${active ? " navbar-link-active" : ""}`;
                }}
              >
                <span className="navbar-link-your">your&nbsp;</span>
                <span className="navbar-link-label">{label}</span>
              </NavLink>
            ))}
          </nav>

          <Link
            to="/your-profile"
            className="navbar-avatar"
            aria-label="Your profile"
          >
            <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">
              <circle cx="24" cy="24" r="24" fill="#a3a3a3" />
              <circle cx="24" cy="18" r="8" fill="#23262b" />
              <path
                d="M8 40c2-9 9-13 16-13s14 4 16 13a24 24 0 0 1-32 0z"
                fill="#23262b"
              />
            </svg>
          </Link>
        </>
      )}

      {!loading && !user && (
        <nav className="navbar-auth" aria-label="Account">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `navbar-link${isActive ? " navbar-link-active" : ""}`
            }
          >
            <span className="navbar-link-label">log in</span>
          </NavLink>
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `navbar-link${isActive ? " navbar-link-active" : ""}`
            }
          >
            <span className="navbar-link-label">sign up</span>
          </NavLink>
        </nav>
      )}
    </header>
  );
}
