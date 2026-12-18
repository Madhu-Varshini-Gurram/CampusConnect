import { useState } from "react";
import "../Profile.css";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../redux/store.jsx";
function Profile() {
  const loggedInUser = useSelector((state) => state.loggedInUser);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState({
    name: loggedInUser?.name || loggedInUser?.fullName || "",
    email: loggedInUser?.email || "",
    role: loggedInUser?.role || "Student",
    photo: loggedInUser?.photo || "",
  });

  // Get registrations
  const registrations = JSON.parse(
    localStorage.getItem(`registrations_${loggedInUser?.email}`) || "[]",
  );

  const myRegistrations = registrations.filter(
    (registration) => registration.userEmail === profile.email,
  ).length;

  // Get completed tasks
  const tasks = JSON.parse(
    localStorage.getItem(`tasks_${loggedInUser?.email}`) || "[]",
  );
  const completedTasks = tasks.filter((task) => task.completed).length;

  // Get notices read by the logged-in user
  const readNotices = JSON.parse(
    localStorage.getItem(`readNotices_${loggedInUser?.email}`) || "[]",
  );
  const noticesRead = readNotices.filter(
    (notice) => notice.userEmail === profile.email,
  ).length;

  // Change profile photo
  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        const photo = reader.result;

        setProfile((previousProfile) => ({
          ...previousProfile,
          photo,
        }));

        // Save photo in logged-in user
        const updatedUser = {
          ...loggedInUser,
          photo,
        };

        localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
        dispatch(loginUser(updatedUser));
        // Also update registered users
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        const updatedUsers = users.map((user) =>
          user.email === profile.email ? { ...user, photo } : user,
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-page">
      <h3 className="fw-bold mb-4">My Profile</h3>

      <div className="row g-4">
        {/* Profile Information */}
        <div className="col-lg-8">
          <div className="profile-card">
            <div className="profile-content">
              <div className="profile-image-section">
                <img
                  src={
                    profile.photo ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  alt="Profile"
                  className="profile-image"
                />

                <label className="btn profile-btn mt-3">
                  Change Photo
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handlePhoto}
                  />
                </label>
              </div>

              {/* Profile Details */}
              <div className="profile-details">
                <p>
                  <strong>Name</strong>
                  <span>:</span>
                  {profile.name}
                </p>

                <p>
                  <strong>Email</strong>
                  <span>:</span>
                  {profile.email}
                </p>

                <p>
                  <strong>Role</strong>
                  <span>:</span>
                  {profile.role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Statistics */}
        <div className="col-lg-4">
          <div className="card">
            <h4 className="fw-bold mb-4">Quick Stats</h4>

            <div className="stat-item">
              <i className="fa-solid fa-calendar-days stat-blue"></i>
              <div>
                <p>Events Joined</p>
                <h5>{myRegistrations}</h5>
              </div>
            </div>

            <div className="stat-item">
              <i className="fa-solid fa-square-check stat-green"></i>
              <div>
                <p>Tasks Completed</p>
                <h5>{completedTasks}</h5>
              </div>
            </div>

            <div className="stat-item">
              <i className="fa-solid fa-star stat-orange"></i>
              <div>
                <p>Notices Read</p>
                <h5>{noticesRead}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
