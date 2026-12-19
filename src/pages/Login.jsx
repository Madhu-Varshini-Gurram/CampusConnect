import { useState } from "react";
import loginImg from "../assets/images/login_img.png";
import "../Login.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/store.jsx";
import { Link } from "react-router-dom";
function Login() {
  let nav = useNavigate();
  const dispatch = useDispatch();

  let [rememberMe, setRememberMe] = useState(false);

  let [user, setUser] = useState({
    email: "",
    password: "",
  });

  let { email, password } = user;

  const [resetUser, setResetUser] = useState({
    resetEmail: "",
    newPassword: "",
    confirmPassword: "",
  });

  let { resetEmail, newPassword, confirmPassword } = resetUser;

  const [message, setMessage] = useState({
    text: "",
    type: "",
  });

  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Login input changes
  let handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setMessage({ text: "", type: "" });
  };

  // Login functionality
  let handleSubmit = (e) => {
    e.preventDefault();

    setMessage({ text: "", type: "" });

    if (!rememberMe) {
      setMessage({
        text: "Please select Remember Me before login!",
        type: "error",
      });
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let logged = users.find(
      (user) =>
        user.email === email.trim().toLowerCase() && user.password === password,
    );

    if (logged) {
      localStorage.setItem("loggedInUser", JSON.stringify(logged));
      dispatch(loginUser(logged));

      setMessage({
        text: "Login successful!",
        type: "success",
      });

      setTimeout(() => {
        nav("/dashboard");
      }, 1500);
    } else {
      setMessage({
        text: "Invalid email or password!",
        type: "error",
      });
    }
  };

  // reset input change
  const handleResetChange = (e) => {
    setResetUser({
      ...resetUser,
      [e.target.name]: e.target.value,
    });

    setMessage({ text: "", type: "" });
  };

  // Forgot password functionality
  const handleForgotPassword = (e) => {
    e.preventDefault();

    setMessage({ text: "", type: "" });

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userIndex = users.findIndex(
      (user) => user.email === resetEmail.trim().toLowerCase(),
    );

    if (userIndex === -1) {
      setMessage({
        text: "Email is not registered!",
        type: "error",
      });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({
        text: "Password must contain at least 6 characters!",
        type: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({
        text: "Passwords do not match!",
        type: "error",
      });
      return;
    }

    users[userIndex].password = newPassword;

    localStorage.setItem("users", JSON.stringify(users));

    setMessage({
      text: "Password changed successfully! Please login.",
      type: "success",
    });

    setResetUser({
      resetEmail: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowForgotPassword(false);
  };

  return (
    <div className="login-container">
      {/* Left Image */}
      <div className="login-left">
        <img src={loginImg} alt="Login" />
      </div>

      {/* Right Section */}
      <div className="login-right px-5">
        {showForgotPassword ? (
          /* Forgot Password Form */
          <div className="forgot-container">
            <div className="forgot-heading">
              <div className="forgot-icon">
                <i className="fa-solid fa-lock"></i>
              </div>

              <h2 className="fw-bold">Reset Password</h2>

              <p className="text-muted">
                Enter your registered email and create a new password.
              </p>
            </div>
            <div className="login-form">
              <form onSubmit={handleForgotPassword}>
                {message.text && (
                  <div
                    className={`alert ${
                      message.type === "success"
                        ? "alert-success"
                        : "alert-danger"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <div className="mb-3 input-icon">
                  <i className="fa-solid fa-envelope"></i>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter registered email"
                    name="resetEmail"
                    value={resetEmail}
                    onChange={handleResetChange}
                    required
                  />
                </div>

                <div className="mb-3 input-icon">
                  <i className="fa-solid fa-lock"></i>

                  <input
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={handleResetChange}
                    className="form-control"
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div className="mb-3 input-icon">
                  <i className="fa-solid fa-lock"></i>

                  <input
                    type="password"
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={handleResetChange}
                    className="form-control"
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                <button className="btn" type="submit">
                  Reset Password
                </button>

                <p
                  className="back-login mt-4"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setMessage({ text: "", type: "" });
                  }}
                >
                  <i className="fa-solid fa-arrow-left me-2"></i>
                  Back to Login
                </p>
              </form>
            </div>
          </div>
        ) : (
          /* Login Form */
          <>
            <div className="login-tabs">
              <h2 className="active-tab">Login</h2>
              <h2 onClick={() => nav("/register")}>Register</h2>
            </div>

            <div className="login-form">
              <form onSubmit={handleSubmit}>
                {message.text && (
                  <div
                    className={`alert ${
                      message.type === "success"
                        ? "alert-success"
                        : "alert-danger"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <div className="mb-3 input-icon">
                  <i className="fa-solid fa-envelope"></i>

                  <input
                    type="email"
                    name="email"
                    value={email}
                    className="form-control"
                    placeholder="Enter your email"
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="mb-3 input-icon">
                  <i className="fa-solid fa-lock"></i>

                  <input
                    type="password"
                    name="password"
                    value={password}
                    className="form-control"
                    placeholder="Enter your password"
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="checkDefault"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />

                    <label className="form-check-label" htmlFor="checkDefault">
                      Remember me
                    </label>
                  </div>

                  <span
                    className="forgot-link"
                    onClick={() => {
                      setShowForgotPassword(true);
                      setMessage({ text: "", type: "" });
                    }}
                  >
                    Forgot Password?
                  </span>
                </div>

                <button className="btn" type="submit">
                  Login
                </button>

                <p style={{ paddingTop: "20px" }}>
                  Don't have an Account?{" "}
                  <span
                    style={{
                      color: "#4931a8",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                    onClick={() => nav("/register")}
                  >
                    Register here
                  </span>
                </p>

                <div className="back-home">
                  <Link to="/">← Back to Home</Link>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
