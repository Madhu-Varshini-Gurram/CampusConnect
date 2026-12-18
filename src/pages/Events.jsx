import events from "../data/events";
import { useState } from "react";
import { useSelector } from "react-redux";

function Events() {
  const [search, setSearch] = useState("");

  const loggedInUser = useSelector((state) => state.loggedInUser);

  const registrationKey = `registrations_${loggedInUser?.email}`;

  const [registrations, setRegistrations] = useState(() =>
    JSON.parse(localStorage.getItem(registrationKey) || "[]"),
  );

  const handleRegister = (eventId) => {
    if (!loggedInUser) {
      alert("Please login first!");
      return;
    }

    const alreadyRegistered = registrations.some(
      (registration) =>
        registration.eventId === eventId &&
        registration.userEmail === loggedInUser.email,
    );

    if (alreadyRegistered) {
      alert("You have already registered for this event!");
      return;
    }

    const newRegistration = {
      eventId: eventId,
      userEmail: loggedInUser.email,
    };

    const updatedRegistrations = [...registrations, newRegistration];

    setRegistrations(updatedRegistrations);

    localStorage.setItem(registrationKey, JSON.stringify(updatedRegistrations));

    alert("Registration successful!");
  };

  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.date} ${event.venue}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="row align-items-center mb-4">
        <div className="col-md-6">
          <h3 style={{ fontWeight: "700" }}>College Events</h3>
        </div>

        <div className="col-md-6 text-md-end">
          <input
            type="text"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events.."
            className="form-control d-inline-block"
            style={{ width: "60%" }}
          />
        </div>
      </div>

      <div className="row g-4">
        {filteredEvents.map((event) => {
          const isRegistered = registrations.some(
            (registration) =>
              registration.eventId === event.id &&
              registration.userEmail === loggedInUser?.email,
          );

          return (
            <div className="col-lg-4 col-md-6 col-12" key={event.id}>
              <img
                src={event.image}
                alt={event.title}
                className="image"
                style={{ height: "230px" }}
              />

              <h5 className="mt-3">{event.title}</h5>

              <p>
                <i className="fa-solid fa-calendar-days"></i> {event.date}
              </p>

              <p>
                <i className="fa-solid fa-location-dot"></i> {event.venue}
              </p>

              <button
                className="btn"
                disabled={isRegistered}
                onClick={() => handleRegister(event.id)}
                style={{
                  backgroundColor: isRegistered ? "green" : "rgb(84, 14, 154)",
                  color: "white",
                }}
              >
                {isRegistered ? "Registered" : "Register Now"}
              </button>
            </div>
          );
        })}

        {filteredEvents.length === 0 && (
          <p className="text-center">No events found!</p>
        )}
      </div>
    </div>
  );
}

export default Events;
