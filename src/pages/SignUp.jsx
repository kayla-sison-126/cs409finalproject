import "../styles/LogIn.css";

export default function SignUp() {
  return (
    <>
      <div className="login-content"  style={{ marginTop: '60px'}}>
        <div>
          <div className="login-header">
            <p id="login-log">sign&nbsp;</p>
            <p id="login-in">up</p>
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
            <p className="login-label">retype password</p>
            <input
              className="password-input"
              type="text"
              label="Password"
              placeholder="re-enter password..."
            />
            <div className="login-signup">
              <p className="login-signup-text">already have an account?</p>
              <p className="login-signup-link">log in</p>
            </div>
            <div className="login-btn">
              <p className="login-btn-text">sign up</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
