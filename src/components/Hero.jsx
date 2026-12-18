import { Link } from "react-router-dom";
import "../App.css";

function Hero() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>
          <span style={{ color: "black" }}>Campus</span>Connect
        </h1>

        <h2>
          Your College Life, <br />
          All in One Place !
        </h2>
        <p>
          Manage your profile, explore events, <br />
          check notices and stay organized
        </p>

        <Link to="/login" className="get-started">
          {" "}
          Get Started{" "}
        </Link>
      </div>
    </div>
  );
}

export default Hero;
