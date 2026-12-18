import React from "react";

function FeatureCards() {
  return (
    <div className="row mt-5 g-4 px-3 px-md-5 text-center">
      <div className="col-12 col-sm-6 col-lg-3">
        <div className="feature-cards">
          <i
            className="fa-solid fa-calendar-days"
            style={{ color: "rgb(84, 14, 154)" }}
          ></i>
          <h4>Event Management</h4>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-3">
        <div className="feature-cards">
          <i
            className="fa-solid fa-bell"
            style={{ color: "rgb(84, 14, 154)" }}
          ></i>
          <h4>Notice Board</h4>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-3">
        <div className="feature-cards">
          <i
            className="fa-solid fa-square-check"
            style={{ color: "rgb(15, 103, 54)" }}
          ></i>
          <h4>Task Tracker</h4>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-3">
        <div className="feature-cards">
          <i
            className="fa-solid fa-user"
            style={{ color: "rgb(17, 90, 186)" }}
          ></i>
          <h4>Profile Management</h4>
        </div>
      </div>
    </div>
  );
}

export default FeatureCards;
