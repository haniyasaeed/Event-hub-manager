import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getEventsAPI } from "../utils/api";
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineClock, HiOutlineSearch, HiOutlineUsers, HiOutlineSparkles, HiOutlineLightningBolt, HiOutlineUserAdd, HiOutlineTicket, HiOutlineCheckCircle, HiOutlineStar, HiOutlineArrowRight } from "react-icons/hi";
import Footer from "../components/Footer";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Workshop", "Seminar", "Meetup", "Hackathon", "Conference", "Other"];

  useEffect(() => { fetchEvents(); }, [category]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category !== "All") params.category = category;
      if (search) params.search = search;
      const { data } = await getEventsAPI(params);
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => { e.preventDefault(); fetchEvents(); };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-PK", {
      weekday: "short", year: "numeric", month: "short", day: "numeric",
    });
  };

  const howItWorks = [
    { icon: <HiOutlineSearch size={30} />, title: "Discover", desc: "Browse events happening across Pakistan — workshops, hackathons, seminars and meetups", color: "#ff6b6b", gradient: "linear-gradient(135deg, #ff6b6b, #ff8e53)" },
    { icon: <HiOutlineUserAdd size={30} />, title: "Register", desc: "Create your free account and register for events with just a single click", color: "#4ecdc4", gradient: "linear-gradient(135deg, #4ecdc4, #44b09e)" },
    { icon: <HiOutlineTicket size={30} />, title: "Attend", desc: "Show up, learn new skills, network with professionals, and grow your career", color: "#a855f7", gradient: "linear-gradient(135deg, #a855f7, #6366f1)" },
  ];

  const testimonials = [
    { name: "Ahmed Raza", role: "CS Student, FAST", text: "EventHub helped me find the best hackathons in Lahore. I won my first prize at a hackathon I found here!", avatar: "A" },
    { name: "Sara Khan", role: "Developer, Arbisoft", text: "The best platform for tech events in Pakistan. I've attended 12 workshops through EventHub so far.", avatar: "S" },
    { name: "Bilal Ahmed", role: "Freelancer", text: "Clean interface, easy registration. I love how I can track all my upcoming events in one place.", avatar: "B" },
  ];

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <div style={{
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 70%, #0f0c29 100%)",
        backgroundSize: "300% 300%", animation: "gradientShift 10s ease infinite",
        color: "white", padding: "5rem 2rem 4.5rem", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "10%", left: "8%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(255,107,107,0.15) 0%, transparent 70%)", borderRadius: "50%", animation: "float 6s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "8%", width: "280px", height: "280px", background: "radial-gradient(circle, rgba(78,205,196,0.12) 0%, transparent 70%)", borderRadius: "50%", animation: "float 8s ease-in-out infinite reverse" }} />
        <div style={{ position: "absolute", top: "35%", right: "20%", width: "180px", height: "180px", background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)", borderRadius: "50%", animation: "float 5s ease-in-out infinite 1s" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "750px", margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "30px", padding: "8px 20px", fontSize: "0.88rem", marginBottom: "1.5rem", animation: "fadeInUp 0.5s ease" }}>
            <HiOutlineSparkles style={{ color: "#fbbf24" }} />
            Pakistan's #1 Event Discovery Platform
          </div>

          <h1 style={{ fontSize: "3.2rem", marginBottom: "1rem", fontFamily: "'Playfair Display', serif", lineHeight: 1.15, letterSpacing: "-1px", animation: "fadeInUp 0.6s ease" }}>
            Discover{" "}
            <span style={{ background: "linear-gradient(135deg, #ff6b6b, #ff8e53, #fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Amazing Events
            </span>
            <br />Near You
          </h1>
          <p style={{ fontSize: "1.15rem", opacity: 0.75, marginBottom: "2.5rem", lineHeight: 1.7, animation: "fadeInUp 0.7s ease" }}>
            Workshops, seminars, hackathons, and meetups across Pakistan.
            Register in one click and never miss an opportunity.
          </p>

          <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px", maxWidth: "540px", margin: "0 auto", animation: "fadeInUp 0.8s ease" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(15px)", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.12)", padding: "0 18px" }}>
              <HiOutlineSearch style={{ fontSize: "1.3rem", opacity: 0.5 }} />
              <input type="text" placeholder="Search events, workshops, hackathons..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, background: "transparent", border: "none", color: "white", padding: "16px 14px", fontSize: "1rem", fontFamily: "inherit", outline: "none" }} />
            </div>
            <button type="submit" className="btn" style={{ background: "linear-gradient(135deg, #ff6b6b, #ff8e53)", color: "white", padding: "16px 28px", borderRadius: "14px", boxShadow: "0 4px 20px rgba(255,107,107,0.4)", fontWeight: 600 }}>
              <HiOutlineLightningBolt /> Search
            </button>
          </form>

          <div style={{ display: "flex", justifyContent: "center", gap: "2.5rem", marginTop: "2.5rem", animation: "fadeInUp 0.9s ease" }}>
            {[ { num: events.length + "+", label: "Active Events" }, { num: "500+", label: "Attendees" }, { num: "10+", label: "Cities" } ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "1.5rem", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{s.num}</div>
                <div style={{ fontSize: "0.82rem", opacity: 0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== HOW IT WORKS — STYLISH ===== */}
      <div style={{ background: "white", padding: "5rem 2rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(255,107,107,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ display: "inline-block", fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "3px", color: "white", background: "linear-gradient(135deg, #ff6b6b, #ff8e53)", padding: "6px 18px", borderRadius: "25px", marginBottom: "1rem" }}>How It Works</span>
          <h2 style={{ fontSize: "2.2rem", marginTop: "0.75rem", marginBottom: "1rem", fontFamily: "'Playfair Display', serif" }}>
            Get Started in Three Steps
          </h2>
          <p style={{ color: "#9090a7", fontSize: "1rem", marginBottom: "3.5rem", maxWidth: "500px", margin: "0 auto 3.5rem" }}>
            Join thousands of professionals and students discovering events across Pakistan
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem", position: "relative" }}>
            {/* Connecting line */}
            <div style={{ position: "absolute", top: "55px", left: "20%", right: "20%", height: "2px", background: "linear-gradient(90deg, #ff6b6b33, #4ecdc433, #a855f733)", zIndex: 0 }} />

            {howItWorks.map((step, i) => (
              <div key={i} style={{
                padding: "2.5rem 2rem", borderRadius: "24px",
                background: "white", border: "1px solid #f0f0f8",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "default", textAlign: "center", position: "relative", zIndex: 1,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${step.color}15`; e.currentTarget.style.borderColor = `${step.color}30`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#f0f0f8"; }}
              >
                <div style={{
                  width: "72px", height: "72px", borderRadius: "20px",
                  background: step.gradient, color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1.5rem",
                  boxShadow: `0 8px 25px ${step.color}30`,
                  transition: "all 0.3s ease",
                }}>
                  {step.icon}
                </div>
                <span style={{
                  display: "inline-block", width: "28px", height: "28px", borderRadius: "50%",
                  background: step.gradient, color: "white",
                  fontSize: "0.8rem", fontWeight: 700, lineHeight: "28px",
                  marginBottom: "0.75rem",
                  boxShadow: `0 4px 12px ${step.color}30`,
                }}>
                  {i + 1}
                </span>
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>{step.title}</h3>
                <p style={{ color: "#9090a7", fontSize: "0.92rem", lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== EVENTS SECTION ===== */}
      <div style={{ background: "#f5f5fa", padding: "3rem 0" }}>
        <div className="page-container" style={{ paddingTop: 0 }}>
          {/* Category Filter */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid #e4e4ee" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#9090a7", padding: "8px 0", marginRight: "8px" }}>Filter:</span>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className="btn btn-sm" style={{ borderRadius: "25px", background: category === cat ? "linear-gradient(135deg, #ff6b6b, #ff8e53)" : "white", color: category === cat ? "white" : "#555570", border: category === cat ? "none" : "2px solid #e4e4ee", boxShadow: category === cat ? "0 4px 15px rgba(255,107,107,0.3)" : "var(--shadow-sm)", transition: "all 0.3s ease" }}>
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "4px" }}>
                {category === "All" ? "🔥 All Events" : `📁 ${category} Events`}
              </h2>
              <p style={{ color: "#9090a7", fontSize: "0.92rem" }}>{events.length} event{events.length !== 1 ? "s" : ""} found</p>
            </div>
          </div>

          {loading ? (
            <div className="loading-container"><div className="spinner"></div><p>Loading events...</p></div>
          ) : events.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">📭</div><h3>No events found</h3><p>Try a different search or category</p></div>
          ) : (
            <div className="events-grid">
              {events.map((event) => (
                <Link to={`/event/${event._id}`} key={event._id} style={{ textDecoration: "none" }}>
                  <div className="event-card">
                    <div style={{ overflow: "hidden", position: "relative" }}>
                      <img src={event.image} alt={event.title} className="event-card-image" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400"; }} />
                      <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                        <span className="event-card-category">{event.category}</span>
                      </div>
                    </div>
                    <div className="event-card-body">
                      <h3 className="event-card-title">{event.title}</h3>
                      <p style={{ color: "#9090a7", fontSize: "0.9rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{event.description}</p>
                      <div className="event-card-info">
                        <span><HiOutlineCalendar /> {formatDate(event.date)}</span>
                        <span><HiOutlineClock /> {event.time}</span>
                        <span><HiOutlineLocationMarker /> {event.venue}</span>
                      </div>
                    </div>
                    <div className="event-card-footer">
                      <span style={{ fontSize: "0.85rem", color: "#9090a7", display: "flex", alignItems: "center", gap: 4 }}><HiOutlineUsers /> {event.maxAttendees} seats</span>
                      <span className="btn btn-sm" style={{ background: "linear-gradient(135deg, #ff6b6b, #ff8e53)", color: "white", borderRadius: "8px", display: "flex", alignItems: "center", gap: "4px" }}>Details <HiOutlineArrowRight /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== TESTIMONIALS ===== */}
      <div style={{ background: "white", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ display: "inline-block", fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "3px", color: "white", background: "linear-gradient(135deg, #a855f7, #6366f1)", padding: "6px 18px", borderRadius: "25px", marginBottom: "1rem" }}>Testimonials</span>
          <h2 style={{ fontSize: "2rem", marginTop: "0.75rem", marginBottom: "3rem", fontFamily: "'Playfair Display', serif" }}>
            Loved by Community
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                padding: "2rem", borderRadius: "20px", border: "1px solid #f0f0f8",
                textAlign: "left", transition: "all 0.3s ease", background: "white",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ display: "flex", gap: "3px", marginBottom: "1rem" }}>
                  {[1,2,3,4,5].map(s => <HiOutlineStar key={s} style={{ color: "#fbbf24", fontSize: "1.1rem" }} />)}
                </div>
                <p style={{ color: "#555570", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: i === 0 ? "linear-gradient(135deg, #ff6b6b, #ff8e53)" : i === 1 ? "linear-gradient(135deg, #4ecdc4, #44b09e)" : "linear-gradient(135deg, #a855f7, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{t.name}</div>
                    <div style={{ color: "#9090a7", fontSize: "0.82rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== CTA SECTION ===== */}
      <div style={{
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 100%)",
        padding: "5rem 2rem", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,107,107,0.1) 0%, transparent 70%)", borderRadius: "50%", animation: "float 6s ease-in-out infinite" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "white", fontSize: "2.5rem", fontFamily: "'Playfair Display', serif", marginBottom: "1rem", lineHeight: 1.2 }}>
            Ready to Discover<br />Your Next Event?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", maxWidth: "500px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Join thousands of attendees and never miss a workshop, seminar, or hackathon again.
          </p>
          <Link to="/signup" className="btn" style={{ background: "linear-gradient(135deg, #ff6b6b, #ff8e53)", color: "white", padding: "16px 40px", borderRadius: "14px", fontSize: "1.1rem", fontWeight: 700, boxShadow: "0 4px 30px rgba(255,107,107,0.4)", display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <HiOutlineCheckCircle size={22} /> Get Started Free
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
