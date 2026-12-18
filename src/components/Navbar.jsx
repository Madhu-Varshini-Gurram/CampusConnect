import React from "react";
import Hero from "./Hero";
import FeatureCards from "./FeatureCards";
import { useNavigate } from "react-router-dom";
import "../App.css";
function Navbar() {
  let nav = useNavigate();
  return (
    <div className="parent">
      <div className="navbar-container">
        <nav className="navbar navbar-expand-lg custom-navbar">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              <i className="fa-sharp fa-solid fa-graduation-cap"></i>
              <span style={{ color: "black" }}>Campus</span>Connect
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav  mx-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/login">
                    Events
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/login">
                    Notices
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/login">
                    Tasks
                  </a>
                </li>
              </ul>

              <div className="nav-buttons">
                <button
                  className="btn login"
                  type="submit"
                  onClick={() => {
                    nav("/login");
                  }}
                >
                  Login
                </button>
                <button
                  className="btn register"
                  type="submit"
                  onClick={() => {
                    nav("/register");
                  }}
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <Hero />
      <FeatureCards />
    </div>
  );
}

export default Navbar;
