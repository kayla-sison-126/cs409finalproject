import "../styles/LogIn.css";

export default function LogIn() {
  return (
    <>
      <div className="login-content">
        <div>
          <div className="login-header">
            <p id="login-log">log&nbsp;</p>
            <p id="login-in">in</p>
          </div>
          <div className="login-card">
            <p className="login-label">username</p>
            <input
              className="username-input"
              type="text"
              label="Username"
              placeholder="enter username..."
            />
            <p className="login-label">password</p>
            <input
              className="password-input"
              type="text"
              label="Password"
              placeholder="enter password..."
            />
            <div className="login-signup">
              <p className="login-signup-text">don't have an account?</p>
              <p className="login-signup-link">sign up</p>
            </div>
            <div className="login-btn">
              <p className="login-btn-text">log in</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
