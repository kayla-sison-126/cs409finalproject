import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../styles/LogIn.css";

export default function LogIn() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/feed");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="login-content">
        <div>
          <div className="login-header">
            <p id="login-log">log&nbsp;</p>
            <p id="login-in">in</p>
          </div>
          <form className="login-card" onSubmit={handleSubmit}>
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
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}
            <div className="login-signup">
              <p className="login-signup-text">don't have an account?</p>
              <Link to="/signup" className="login-signup-link">sign up</Link>
            </div>
            <button className="login-btn" type="submit" disabled={submitting}>
              <span className="login-btn-text">log in</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
