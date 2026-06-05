import { useState, useEffect } from "react";
import { getDashboardStatsAPI, getEventsAPI, deleteEventAPI, createEventAPI, updateEventAPI, getEventRegistrationsAPI } from "../utils/api";
import toast from "react-hot-toast";
import {
  HiOutlineUsers,
  HiOutlineCalendar,
  HiOutlineTicket,
  HiOutlineTrendingUp,
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineEye,
  HiOutlineX,
  HiOutlineCheck,
} from "react-icons/hi";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [activeTab, setActiveTab] = useState("events");
  const [registrations, setRegistrations] = useState([]);
  const [selectedEventTitle, setSelectedEventTitle] = useState("");
  const [regLoading, setRegLoading] = useState(false);

  const emptyForm = {
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    category: "Workshop",
    image: "",
    maxAttendees: 100,
  };
  const [formData, setFormData] = useState(emptyForm);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, eventsRes] = await Promise.all([
        getDashboardStatsAPI(),
        getEventsAPI(),
      ]);
      setStats(statsRes.data);
      setEvents(eventsRes.data);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await deleteEventAPI(id);
      toast.success("Event deleted!");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete event");
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date?.split("T")[0],
      time: event.time,
      venue: event.venue,
      category: event.category,
      image: event.image,
      maxAttendees: event.maxAttendees,
    });
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingEvent(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.date || !formData.time || !formData.venue) {
      toast.error("Please fill in all required fields");
      return;
    }
    setFormLoading(true);
    try {
      if (editingEvent) {
        await updateEventAPI(editingEvent._id, formData);
        toast.success("Event updated!");
      } else {
        await createEventAPI(formData);
        toast.success("Event created!");
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setFormLoading(false);
    }
  };

  const handleViewRegistrations = async (eventId, eventTitle) => {
    setRegLoading(true);
    setSelectedEventTitle(eventTitle);
    setActiveTab("registrations");
    try {
      const { data } = await getEventRegistrationsAPI(eventId);
      setRegistrations(data);
    } catch (error) {
      toast.error("Failed to load registrations");
    } finally {
      setRegLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: "60vh" }}>
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1>📊 Admin Dashboard</h1>
          <p style={{ color: "var(--text-light)" }}>Manage your events and registrations</p>
        </div>
        <button onClick={handleCreate} className="btn btn-primary" style={{ padding: "12px 24px" }}>
          <HiOutlinePlus /> Create Event
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>
            <HiOutlineCalendar />
          </div>
          <div className="stat-number">{stats?.totalEvents || 0}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "var(--success-light)", color: "var(--success)" }}>
            <HiOutlineUsers />
          </div>
          <div className="stat-number">{stats?.totalUsers || 0}</div>
          <div className="stat-label">Registered Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "#f0f0ff", color: "#6c5ce7" }}>
            <HiOutlineTicket />
          </div>
          <div className="stat-number">{stats?.totalRegistrations || 0}</div>
          <div className="stat-label">Total Registrations</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "var(--warning-light)", color: "#e17055" }}>
            <HiOutlineTrendingUp />
          </div>
          <div className="stat-number">{stats?.upcomingEvents || 0}</div>
          <div className="stat-label">Upcoming Events</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        gap: "4px",
        marginBottom: "1.5rem",
        background: "var(--bg-tertiary)",
        padding: "4px",
        borderRadius: "var(--radius-sm)",
        width: "fit-content",
      }}>
        <button
          onClick={() => setActiveTab("events")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: "0.9rem",
            background: activeTab === "events" ? "white" : "transparent",
            color: activeTab === "events" ? "var(--text-dark)" : "var(--text-light)",
            boxShadow: activeTab === "events" ? "var(--shadow-sm)" : "none",
            transition: "var(--transition)",
          }}
        >
          <HiOutlineCalendar style={{ verticalAlign: "middle", marginRight: 6 }} />
          Manage Events
        </button>
        <button
          onClick={() => setActiveTab("registrations")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: "0.9rem",
            background: activeTab === "registrations" ? "white" : "transparent",
            color: activeTab === "registrations" ? "var(--text-dark)" : "var(--text-light)",
            boxShadow: activeTab === "registrations" ? "var(--shadow-sm)" : "none",
            transition: "var(--transition)",
          }}
        >
          <HiOutlineTicket style={{ verticalAlign: "middle", marginRight: 6 }} />
          Registrations
        </button>
      </div>

      {/* Events Table */}
      {activeTab === "events" && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Capacity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src={event.image}
                        alt=""
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "8px",
                          objectFit: "cover",
                        }}
                        onError={(e) => { e.target.src = "https://via.placeholder.com/50"; }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>{event.title}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>
                          {event.description?.substring(0, 50)}...
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="event-card-category">{event.category}</span>
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>{formatDate(event.date)}</td>
                  <td>{event.venue}</td>
                  <td>{event.maxAttendees}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        onClick={() => handleViewRegistrations(event._id, event.title)}
                        className="btn btn-sm btn-secondary"
                        title="View Registrations"
                        style={{ padding: "6px 10px" }}
                      >
                        <HiOutlineEye />
                      </button>
                      <button
                        onClick={() => handleEdit(event)}
                        className="btn btn-sm btn-secondary"
                        title="Edit"
                        style={{ padding: "6px 10px" }}
                      >
                        <HiOutlinePencil />
                      </button>
                      <button
                        onClick={() => handleDelete(event._id, event.title)}
                        className="btn btn-sm"
                        title="Delete"
                        style={{
                          padding: "6px 10px",
                          background: "var(--danger-light)",
                          color: "var(--danger)",
                          border: "none",
                          borderRadius: "var(--radius-sm)",
                          cursor: "pointer",
                        }}
                      >
                        <HiOutlineTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Registrations View */}
      {activeTab === "registrations" && (
        <div>
          {selectedEventTitle && (
            <div style={{
              padding: "12px 16px",
              background: "var(--accent-light)",
              borderRadius: "var(--radius-sm)",
              marginBottom: "1rem",
              color: "var(--accent)",
              fontWeight: 600,
              fontSize: "0.92rem",
            }}>
              Showing registrations for: {selectedEventTitle}
            </div>
          )}

          {regLoading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading registrations...</p>
            </div>
          ) : registrations.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No registrations yet</h3>
              <p>Click the eye icon on any event to view its registrations</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th>Registered On</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg, index) => (
                    <tr key={reg._id}>
                      <td>{index + 1}</td>
                      <td style={{ fontWeight: 500 }}>{reg.user?.name}</td>
                      <td>{reg.user?.email}</td>
                      <td>{reg.event?.title}</td>
                      <td>
                        <span className={`badge ${reg.status === "confirmed" ? "badge-success" : "badge-danger"}`}>
                          {reg.status === "confirmed" ? (
                            <><HiOutlineCheck style={{ verticalAlign: "middle", marginRight: 4 }} />Confirmed</>
                          ) : (
                            <><HiOutlineX style={{ verticalAlign: "middle", marginRight: 4 }} />Cancelled</>
                          )}
                        </span>
                      </td>
                      <td>{formatDate(reg.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 200,
          padding: "1rem",
        }}>
          <div style={{
            background: "white",
            borderRadius: "var(--radius-lg)",
            padding: "2rem",
            width: "100%",
            maxWidth: "550px",
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "var(--shadow-xl)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.4rem" }}>
                {editingEvent ? "✏️ Edit Event" : "➕ Create New Event"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "var(--bg-tertiary)",
                  border: "none",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                }}
              >
                <HiOutlineX />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Title *</label>
                <input
                  type="text"
                  placeholder="e.g., React Workshop 2026"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  placeholder="Describe your event..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "2px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                    resize: "vertical",
                    background: "var(--bg-secondary)",
                    transition: "var(--transition)",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label>Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <input
                    type="text"
                    placeholder="e.g., 2:00 PM - 5:00 PM"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Venue *</label>
                <input
                  type="text"
                  placeholder="e.g., Tech Hub Lahore"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "2px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "1rem",
                      fontFamily: "inherit",
                      background: "var(--bg-secondary)",
                      cursor: "pointer",
                    }}
                  >
                    <option value="Workshop">Workshop</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Meetup">Meetup</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Conference">Conference</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Max Attendees</label>
                  <input
                    type="number"
                    value={formData.maxAttendees}
                    onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                    min="1"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL (optional)</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", marginTop: "1.5rem" }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={formLoading}>
                  {formLoading
                    ? "Saving..."
                    : editingEvent
                    ? "Update Event"
                    : "Create Event"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                  style={{ flex: 0.5 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
