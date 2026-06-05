import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getEventByIdAPI, registerForEventAPI, checkRegistrationAPI, cancelRegistrationAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineLocationMarker,
  HiOutlineUsers,
  HiOutlineTag,
  HiOutlineArrowLeft,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineUser,
} from "react-icons/hi";

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registrationStatus, setRegistrationStatus] = useState(null); // null, {isRegistered, registration}
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (user && event) {
      checkIfRegistered();
    }
  }, [user, event]);

  const fetchEvent = async () => {
    try {
      const { data } = await getEventByIdAPI(id);
      setEvent(data);
    } catch (error) {
      toast.error("Event not found");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const checkIfRegistered = async () => {
    try {
      const { data } = await checkRegistrationAPI(id);
      setRegistrationStatus(data);
    } catch (error) {
      console.error("Error checking registration:", error);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      toast.error("Please login to register for events");
      navigate("/login");
      return;
    }

    setActionLoading(true);
    try {
      await registerForEventAPI(id);
      toast.success("Successfully registered for this event!");
      checkIfRegistered();
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!registrationStatus?.registration?._id) return;

    setActionLoading(true);
    try {
      await cancelRegistrationAPI(registrationStatus.registration._id);
      toast.success("Registration cancelled");
      setRegistrationStatus({ isRegistered: false, registration: null });
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancellation failed");
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-PK", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const isEventPast = () => {
    return new Date(event?.date) < new Date();
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: "60vh" }}>
        <div className="spinner"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div>
      {/* Hero Image */}
      <div style={{
        width: "100%",
        height: "350px",
        position: "relative",
        overflow: "hidden",
      }}>
        <img
          src={event.image}
          alt={event.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/1200x350?text=Event+Image";
          }}
        />
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(to bottom, rgba(26,26,46,0.3) 0%, rgba(26,26,46,0.7) 100%)",
        }} />

        {/* Back Button */}
        <Link to="/" style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          color: "white",
          background: "rgba(0,0,0,0.3)",
          padding: "8px 16px",
          borderRadius: "var(--radius-sm)",
          fontSize: "0.9rem",
          fontWeight: 500,
          backdropFilter: "blur(10px)",
          transition: "var(--transition)",
        }}>
          <HiOutlineArrowLeft /> Back to Events
        </Link>

        {/* Category Badge on Image */}
        <div style={{
          position: "absolute",
          bottom: "20px",
          left: "20px",
        }}>
          <span style={{
            background: "var(--accent)",
            color: "white",
            padding: "6px 16px",
            borderRadius: "20px",
            fontSize: "0.85rem",
            fontWeight: 600,
          }}>
            {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="page-container" style={{ maxWidth: "900px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: "2rem",
          marginTop: "-2rem",
          position: "relative",
          zIndex: 1,
        }}>
          {/* Left — Event Info */}
          <div>
            <div style={{
              background: "white",
              borderRadius: "var(--radius-lg)",
              padding: "2rem",
              boxShadow: "var(--shadow-md)",
              marginBottom: "1.5rem",
            }}>
              <h1 style={{ fontSize: "2rem", marginBottom: "1rem", lineHeight: 1.3 }}>
                {event.title}
              </h1>

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--text-light)",
                fontSize: "0.9rem",
                marginBottom: "1.5rem",
              }}>
                <HiOutlineUser />
                <span>Organized by <strong style={{ color: "var(--text-dark)" }}>{event.createdBy?.name || "Admin"}</strong></span>
              </div>

              <h3 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-medium)",
                marginBottom: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}>
                About this event
              </h3>
              <p style={{
                color: "var(--text-medium)",
                lineHeight: 1.8,
                fontSize: "1rem",
              }}>
                {event.description}
              </p>
            </div>
          </div>

          {/* Right — Registration Card */}
          <div>
            <div style={{
              background: "white",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
              boxShadow: "var(--shadow-md)",
              position: "sticky",
              top: "90px",
            }}>
              {/* Event Details */}
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginBottom: "1.5rem",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--accent-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                    flexShrink: 0,
                  }}>
                    <HiOutlineCalendar size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>Date</div>
                    <div style={{ color: "var(--text-light)", fontSize: "0.88rem" }}>
                      {formatDate(event.date)}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--radius-sm)",
                    background: "#e8faf5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--success)",
                    flexShrink: 0,
                  }}>
                    <HiOutlineClock size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>Time</div>
                    <div style={{ color: "var(--text-light)", fontSize: "0.88rem" }}>
                      {event.time}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--warning-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#e17055",
                    flexShrink: 0,
                  }}>
                    <HiOutlineLocationMarker size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>Venue</div>
                    <div style={{ color: "var(--text-light)", fontSize: "0.88rem" }}>
                      {event.venue}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--radius-sm)",
                    background: "#f0f0ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#6c5ce7",
                    flexShrink: 0,
                  }}>
                    <HiOutlineUsers size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>Capacity</div>
                    <div style={{ color: "var(--text-light)", fontSize: "0.88rem" }}>
                      {event.maxAttendees} attendees max
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "var(--border-light)", margin: "1.25rem 0" }} />

              {/* Registration Button */}
              {isEventPast() ? (
                <div style={{
                  textAlign: "center",
                  padding: "12px",
                  background: "var(--bg-tertiary)",
                  borderRadius: "var(--radius-sm)",
                  color: "var(--text-light)",
                  fontWeight: 500,
                }}>
                  This event has already passed
                </div>
              ) : registrationStatus?.isRegistered ? (
                <div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 16px",
                    background: "var(--success-light)",
                    borderRadius: "var(--radius-sm)",
                    color: "var(--success)",
                    fontWeight: 600,
                    marginBottom: "12px",
                    fontSize: "0.92rem",
                  }}>
                    <HiOutlineCheckCircle size={20} />
                    You are registered!
                  </div>
                  <button
                    onClick={handleCancel}
                    disabled={actionLoading}
                    className="btn btn-outline"
                    style={{ width: "100%", color: "var(--danger)", borderColor: "var(--danger)" }}
                  >
                    <HiOutlineXCircle />
                    {actionLoading ? "Cancelling..." : "Cancel Registration"}
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={actionLoading}
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "14px", fontSize: "1.05rem" }}
                >
                  {actionLoading ? "Registering..." : user ? "Register for This Event" : "Login to Register"}
                </button>
              )}

              {!user && (
                <p style={{
                  textAlign: "center",
                  marginTop: "12px",
                  fontSize: "0.85rem",
                  color: "var(--text-light)",
                }}>
                  <Link to="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>Login</Link> or{" "}
                  <Link to="/signup" style={{ color: "var(--accent)", fontWeight: 600 }}>Sign up</Link> to register
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
