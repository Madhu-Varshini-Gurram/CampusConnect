import { useState } from "react";
import notices from "../data/notices";
import { useSelector } from "react-redux";
function Notices() {
  const loggedInUser = useSelector((state) => state.loggedInUser);
  const noticeKey = `readNotices_${loggedInUser?.email}`;
  const [readNotices, setReadNotices] = useState(() =>
    JSON.parse(localStorage.getItem(noticeKey) || "[]"),
  );

  const [search, setSearch] = useState("");

  // Check whether a notice is read by the current user
  const isNoticeRead = (noticeId) => {
    return readNotices.some(
      (item) =>
        item.noticeId === noticeId && item.userEmail === loggedInUser?.email,
    );
  };

  // Count unread notices for this user
  const newNotices = notices.filter(
    (notice) => !isNoticeRead(notice.id),
  ).length;

  // Automatically update button text based on unread count
  const isAllRead = newNotices === 0;

  // Mark individual notice as read
  const handleMarkAsRead = (noticeId) => {
    if (!loggedInUser || isNoticeRead(noticeId)) return;

    const updatedReadNotices = [
      ...readNotices,
      {
        noticeId: noticeId,
        userEmail: loggedInUser.email,
      },
    ];

    setReadNotices(updatedReadNotices);

    localStorage.setItem(noticeKey, JSON.stringify(updatedReadNotices));
  };

  // Toggle Read All / Unread All
  const handleToggleRead = () => {
    if (!loggedInUser) return;

    let updatedReadNotices;

    if (isAllRead) {
      // Mark all notices as unread for current user
      updatedReadNotices = readNotices.filter(
        (item) => item.userEmail !== loggedInUser.email,
      );
    } else {
      // Mark all notices as read for current user
      const unreadNotices = notices
        .filter((notice) => !isNoticeRead(notice.id))
        .map((notice) => ({
          noticeId: notice.id,
          userEmail: loggedInUser.email,
        }));

      updatedReadNotices = [...readNotices, ...unreadNotices];
    }

    setReadNotices(updatedReadNotices);

    localStorage.setItem(noticeKey, JSON.stringify(updatedReadNotices));
  };

  // Search notices
  // Show unread notices first, followed by read notices
  const filteredNotices = notices
    .filter((notice) =>
      `${notice.title} ${notice.description} ${notice.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      return Number(isNoticeRead(a.id)) - Number(isNoticeRead(b.id));
    });

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between">
        <h3 className="fw-bold mb-3">College Notices</h3>

        <button
          className="btn btn-sm"
          onClick={handleToggleRead}
          style={{
            backgroundColor: "#6633cc",
            color: "white",
          }}
        >
          <i className="fa-solid fa-check-double me-2"></i>
          {isAllRead ? "Unread All" : "Read All"}
        </button>
      </div>

      <p>
        New Notices: <strong>{newNotices}</strong>
      </p>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search notices..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row g-3">
        {filteredNotices.map((notice) => {
          const read = isNoticeRead(notice.id);

          return (
            <div className="col-12" key={notice.id}>
              <div className="card p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h5>{notice.title}</h5>

                  <span
                    className={`badge ${read ? "bg-secondary" : "bg-danger"}`}
                  >
                    {read ? "Read" : "New"}
                  </span>
                </div>

                <p>{notice.description}</p>

                <small className="text-muted">
                  {notice.date} | {notice.category}
                </small>

                <div className="mt-3">
                  {!read && (
                    <button
                      className="btn btn-sm"
                      onClick={() => handleMarkAsRead(notice.id)}
                      style={{
                        backgroundColor: "#6633cc",
                        color: "white",
                      }}
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredNotices.length === 0 && (
          <p className="text-center">No notices found!</p>
        )}
      </div>
    </div>
  );
}

export default Notices;
