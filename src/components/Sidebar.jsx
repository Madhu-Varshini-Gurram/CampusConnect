import { NavLink } from "react-router-dom";
import "../Sidebar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/store.jsx";
function Sidebar() {
  let [isOpen, setIsOpen] = useState(false);
  const nav = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    dispatch(logoutUser());
    nav("/login");
  };
  return (
    <>
      <button
        className={`menu-toggle ${isOpen ? "hide" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="fa-solid fa-bars"></i>
      </button>
      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
      )}

      <div className={`sidebar ${isOpen ? "show" : ""}`}>
        <div className="heading">
          <i className="fa-solid fa-graduation-cap"></i>
          <h1>CampusConnect</h1>
        </div>
        <nav className="sidebar-menu m-4">
          <ul>
            <li>
              <NavLink
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-house"></i>

                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-user"></i>
                <span>Profile</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/events"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-calendar-days"></i>
                <span>Events</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-registrations"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-calendar-check"></i>
                <span>My Registrations</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/notices"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-bell"></i>
                <span> Notices</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/tasks"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-list-check"></i>
                <span>Tasks</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/"
                onClick={handleLogout}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <i className="fa-solid fa-right-from-bracket"></i>
                <span> Logout</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;
