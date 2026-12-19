import { useState } from "react";
import loginImg from "../assets/images/login_img.png";
import "../Login.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Register() {
  let [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState({
    text: "",
    type: "",
  });
  const { name, email, password, confirmPassword } = user;
  let nav = useNavigate();

  let handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });
    if (password !== confirmPassword) {
      setMessage({
        text: "Passwords do not match!",
        type: "error",
      });
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(
      (user) => user.email == email.trim().toLowerCase(),
    );

    if (existingUser) {
      setMessage({
        text: "Email already registered!",
        type: "error",
      });
      return;
    }

    let newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    setMessage({
      text: "Registration successful!",
      type: "success",
    });

    setTimeout(() => {
      nav("/login");
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src={loginImg} alt="image" />
      </div>

      <div className="login-right px-5">
        <div className="login-tabs">
          <h2 onClick={() => nav("/login")}>Login</h2>
          <h2 className="active-tab">Register</h2>
        </div>

        <div className="login-form">
          <form onSubmit={handleSubmit}>
            {message.text && (
              <div
                className={`alert ${
                  message.type === "success" ? "alert-success" : "alert-danger"
                }`}
              >
                {message.text}
              </div>
            )}
            <div className="mb-3 input-icon">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                name="name"
                value={name}
                className="form-control"
                placeholder="Enter your Name"
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
            <div className="mb-3 input-icon">
              <i className="fa-solid fa-envelope"></i>

              <input
                type="email"
                name="email"
                value={email}
                className="form-control"
                placeholder="Enter your email"
                autoComplete="email"
                onChange={handleChange}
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
                autoComplete="new-password"
                required
              />
            </div>

            <div className="mb-3 input-icon">
              <i className="fa-solid fa-lock"></i>

              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                className="form-control"
                placeholder="Confirm your password"
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>

            <button type="submit" className="btn">
              Register
            </button>

            <p style={{ paddingTop: "20px" }}>
              Already have an Account?{" "}
              <span
                style={{
                  color: "#4931a8",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
                onClick={() => nav("/login")}
              >
                Login
              </span>
            </p>

            <div className="back-home">
              <Link to="/">← Back to Home</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
