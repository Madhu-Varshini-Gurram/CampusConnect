import events from "../data/events";
import notices from "../data/notices";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Dashboard() {
  const loggedInUser = useSelector((state) => state.loggedInUser);

  const tasks = JSON.parse(
    localStorage.getItem(`tasks_${loggedInUser?.email}`) || "[]",
  );

  const registrations = JSON.parse(
    localStorage.getItem(`registrations_${loggedInUser?.email}`) || "[]",
  );

  const readNotices = JSON.parse(
    localStorage.getItem(`readNotices_${loggedInUser?.email}`) || "[]",
  );

  const totalEvents = events.length;

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  const myRegistrations = registrations.filter(
    (registration) => registration.userEmail === loggedInUser?.email,
  ).length;

  const newNotices = notices.filter(
    (notice) =>
      !readNotices.some(
        (item) =>
          item.noticeId === notice.id && item.userEmail === loggedInUser?.email,
      ),
  ).length;

  const upcomingEvent = events[0];

  const unreadNotices = notices.filter(
    (notice) =>
      !readNotices.some(
        (item) =>
          item.noticeId === notice.id && item.userEmail === loggedInUser?.email,
      ),
  );

  const recentNotices = unreadNotices.slice(0, 2);

  return (
    <div className="dashboard-home">
      <h1>Dashboard</h1>

      <div className="row g-3">
        <div className="col-lg-3 col-md-6 col-12">
          <div className="stats-card">
            <div className="stats-icon events-icon">
              <i className="fa-solid fa-users"></i>
            </div>
            <div>
              <p>Total Events</p>
              <h3>{totalEvents}</h3>{" "}
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <div className="stats-card">
            <div className="stats-icon registrations-icon">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <div>
              <p>My Registrations</p>
              <h3>{myRegistrations}</h3>{" "}
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <div className="stats-card">
            <div className="stats-icon tasks-icon">
              <i className="fa-solid fa-list"></i>
            </div>
            <div>
              <p>Pending Tasks</p>
              <h3>{pendingTasks}</h3>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 col-12">
          <div className="stats-card">
            <div className="stats-icon notices-icon">
              <i className="fa-solid fa-bell"></i>
            </div>
            <div>
              <p>New Notices</p>
              <h3>{newNotices}</h3>{" "}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-6 ">
          <div className="dashboard-section">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Upcoming Events</h4>
              <Link to="/events" className="view-all">
                View All →
              </Link>
            </div>
            {upcomingEvent ? (
              <div className="row g-3 align-items-center">
                <div className="col-md-5">
                  <img
                    src={upcomingEvent.image}
                    alt={upcomingEvent.title}
                    className="image"
                    style={{
                      height: "200px",
                      border: "1px solid grey",
                      borderRadius: "12px",
                    }}
                  />
                </div>

                <div className="col-md-7">
                  <h5>{upcomingEvent.title}</h5>
                  <p>{upcomingEvent.date}</p>
                  <p>{upcomingEvent.venue}</p>
                  <Link
                    to="/events"
                    className="btn"
                    style={{
                      backgroundColor: "#6633cc",
                      color: "white",
                      fontWeight: "500",
                    }}
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            ) : (
              <p>No upcoming events available.</p>
            )}
          </div>
        </div>

        <div className="col-12 col-lg-6 ">
          <div className="dashboard-section">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Recent Notices</h4>
              <Link to="/notices" className="view-all">
                View All →
              </Link>
            </div>

            <div className="notice-list">
              {recentNotices.length > 0 ? (
                recentNotices.map((notice) => (
                  <div className="notice-item" key={notice.id}>
                    <div className="notice-icon">
                      <i className="fa-solid fa-bullhorn"></i>
                    </div>

                    <div className="notice-content">
                      <h6>{notice.title}</h6>
                      <small>{notice.date}</small>
                    </div>
                  </div>
                ))
              ) : (
                <p>No recent notices.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
