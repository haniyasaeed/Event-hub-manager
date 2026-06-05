import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyRegistrationsAPI, cancelRegistrationAPI } from "../utils/api";
import toast from "react-hot-toast";
import {
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineLocationMarker,
  HiOutlineXCircle,
  HiOutlineTicket,
} from "react-icons/hi";

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const { data } = await getMyRegistrationsAPI();
      setRegistrations(data);
    } catch (error) {
      toast.error("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (regId) => {
    if (!window.confirm("Are you sure you want to cancel this registration?")) return;

    try {
      await cancelRegistrationAPI(regId);
      toast.success("Registration cancelled");
      fetchRegistrations(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancellation failed");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-PK", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isEventPast = (dateStr) => new Date(dateStr) < new Date();

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: "60vh" }}>
        <div className="spinner"></div>
        <p>Loading your registrations...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🎫 My Registrations</h1>
        <p>Events you've registered for</p>
      </div>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎪</div>
          <h3>No registrations yet</h3>
          <p>You haven't registered for any events.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem", display: "inline-flex" }}>
            Browse Events
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {registrations.map((reg) => (
            <div
              key={reg._id}
              style={{
                background: "white",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                boxShadow: "var(--shadow-sm)",
                border: "1px solid var(--border-light)",
                display: "flex",
                transition: "var(--transition)",
                opacity: reg.status === "cancelled" ? 0.6 : 1,
              }}
            >
              {/* Event Image */}
              <Link to={`/event/${reg.event?._id}`} style={{ flexShrink: 0 }}>
                <img
                  src={reg.event?.image}
                  alt={reg.event?.title}
                  style={{
                    width: "200px",
                    height: "100%",
                    minHeight: "160px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/200x160?text=Event";
                  }}
                />
              </Link>

              {/* Event Info */}
              <div style={{ flex: 1, padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <span className="event-card-category">{reg.event?.category}</span>
                    <span className={`badge ${reg.status === "confirmed" ? "badge-success" : "badge-danger"}`}>
                      {reg.status === "confirmed" ? "✓ Confirmed" : "✗ Cancelled"}
                    </span>
                    {isEventPast(reg.event?.date) && (
                      <span className="badge badge-warning">Past Event</span>
                    )}
                  </div>

                  <Link to={`/event/${reg.event?._id}`}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.2rem",
                      marginBottom: "8px",
                      color: "var(--text-dark)",
                    }}>
                      {reg.event?.title}
                    </h3>
                  </Link>

                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    color: "var(--text-light)",
                    fontSize: "0.88rem",
                  }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <HiOutlineCalendar /> {formatDate(reg.event?.date)}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <HiOutlineClock /> {reg.event?.time}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <HiOutlineLocationMarker /> {reg.event?.venue}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "1rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid var(--border-light)",
                }}>
                  <span style={{ fontSize: "0.82rem", color: "var(--text-light)" }}>
                    <HiOutlineTicket style={{ verticalAlign: "middle", marginRight: 4 }} />
                    Registered on {formatDate(reg.createdAt)}
                  </span>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <Link to={`/event/${reg.event?._id}`} className="btn btn-sm btn-secondary">
                      View Event
                    </Link>
                    {reg.status === "confirmed" && !isEventPast(reg.event?.date) && (
                      <button
                        onClick={() => handleCancel(reg._id)}
                        className="btn btn-sm btn-outline"
                        style={{ color: "var(--danger)", borderColor: "var(--danger)" }}
                      >
                        <HiOutlineXCircle /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRegistrations;
