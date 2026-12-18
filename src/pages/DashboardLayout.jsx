import Sidebar from "../components/Sidebar";
import "../Dashboard.css";
import { Outlet } from "react-router-dom";
import profileImag from "../assets/images/profile.png";
import { useSelector } from "react-redux";
function DashboardLayout() {
  const loggedInUser = useSelector((state) => state.loggedInUser);
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <div className="dashboard-topbar">
          <h3>Welcome, {loggedInUser?.name || "Student"}! 👋</h3>
          <img
            src={loggedInUser?.photo || profileImag}
            alt="Profile"
            className="topbar-profile"
          />{" "}
        </div>
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
