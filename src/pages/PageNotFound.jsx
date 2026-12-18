import { Link } from "react-router-dom";
import "../PageNotFound.css";

function PageNotFound() {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>The page you are looking for doesn't exist or may have been moved.</p>

      <Link to="/" className="back-home-btn">
        Back to Home
      </Link>
    </div>
  );
}

export default PageNotFound;
