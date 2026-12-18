import { useState } from "react";
import { useSelector } from "react-redux";
import events from "../data/events";

function MyRegistrations() {
  const loggedInUser = useSelector((state) => state.loggedInUser);

  const registrationKey = `registrations_${loggedInUser?.email}`;

  const [registrations, setRegistrations] = useState(() =>
    JSON.parse(localStorage.getItem(registrationKey) || "[]"),
  );

  const myEvents = registrations
    .filter((registration) => registration.userEmail === loggedInUser?.email)
    .map((registration) =>
      events.find((event) => event.id === registration.eventId),
    )
    .filter(Boolean);

  const handleWithdraw = (eventId) => {
    const confirmWithdraw = window.confirm(
      "Are you sure you want to withdraw from this event?",
    );

    if (!confirmWithdraw) return;

    const updatedRegistrations = registrations.filter(
      (registration) =>
        !(
          registration.eventId === eventId &&
          registration.userEmail === loggedInUser.email
        ),
    );

    setRegistrations(updatedRegistrations);

    localStorage.setItem(registrationKey, JSON.stringify(updatedRegistrations));

    alert("You have successfully withdrawn from the event!");
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">My Registered Events</h3>

      <div className="row g-4">
        {myEvents.length > 0 ? (
          myEvents.map((event) => (
            <div className="col-lg-4 col-md-6" key={event.id}>
              <img
                src={event.image}
                alt={event.title}
                className="image"
                style={{
                  height: "230px",
                  width: "100%",
                  objectFit: "cover",
                }}
              />

              <h5 className="mt-3">{event.title}</h5>

              <p>
                <i className="fa-solid fa-calendar-days"></i> {event.date}
              </p>

              <p>
                <i className="fa-solid fa-location-dot"></i> {event.venue}
              </p>

              <button
                className="btn btn-danger"
                onClick={() => handleWithdraw(event.id)}
              >
                Withdraw
              </button>
            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h5>No registered events yet!</h5>
            <p className="text-muted">Register for an event to see it here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyRegistrations;
