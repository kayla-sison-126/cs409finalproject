import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../styles/LogIn.css";

export default function SignUp() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setSubmitting(true);
    try {
      await register(username, email, password);
      navigate("/feed");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="login-content" style={{ marginTop: "60px" }}>
        <div>
          <div className="login-header">
            <p id="login-log">sign&nbsp;</p>
            <p id="login-in">up</p>
          </div>
          <form className="login-card" onSubmit={handleSubmit}>
            <label className="login-label" htmlFor="username">
              username
            </label>
            <input
              id="username"
              value={username}
              className="username-input"
              type="text"
              label="Username"
              placeholder="enter username..."
              required
              onChange={(e) => setUsername(e.target.value)}
            />
            <label className="login-label" htmlFor="email">
              email
            </label>
            <input
              id="email"
              value={email}
              className="username-input"
              type="email"
              label="Username"
              placeholder="enter email address..."
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <label className="login-label" htmlFor="password">
              password
            </label>
            <input
              id="password"
              value={password}
              className="password-input"
              type="password"
              label="Password"
              placeholder="enter password..."
              required
              onChange={(e) => setPassword(e.target.value)}
            />
            <label className="login-label" htmlFor="confirm">
              retype password
            </label>
            <input
              id="confirm"
              value={confirm}
              className="password-input"
              type="password"
              label="Password"
              placeholder="re-enter password..."
              required
              onChange={(e) => setConfirm(e.target.value)}
            />
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <div className="login-signup">
              <p className="login-signup-text">already have an account?</p>
              <Link to="/login" className="login-signup-link">
                log in
              </Link>
            </div>
            <button className="login-btn" type="submit" disabled={submitting}>
              <span className="login-btn-text">sign up</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
