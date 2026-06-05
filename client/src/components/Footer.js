import { Link } from "react-router-dom";
import { HiOutlineCalendar, HiOutlineHeart, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      color: "white",
      marginTop: "4rem",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "3.5rem 2rem 2rem",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
        gap: "2.5rem",
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "40px", height: "40px", background: "linear-gradient(135deg, #ff6b6b, #ff8e53)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(255,107,107,0.3)" }}>
              <HiOutlineCalendar size={20} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700 }}>
              EventHub
            </span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.8, maxWidth: "280px" }}>
            Pakistan's premier platform for discovering and joining community events, workshops, hackathons, and meetups.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "1.25rem" }}>
            {[
              { icon: <FaFacebookF size={14} />, link: "#", color: "#1877f2" },
              { icon: <FaLinkedinIn size={14} />, link: "#", color: "#0a66c2" },
              { icon: <FaTwitter size={14} />, link: "#", color: "#1da1f2" },
              { icon: <FaInstagram size={14} />, link: "#", color: "#e4405f" },
            ].map((s, i) => (
              <a key={i} href={s.link} style={{
                width: "38px", height: "38px", borderRadius: "10px",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "rgba(255,255,255,0.7)", cursor: "pointer", transition: "all 0.3s ease",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = s.color; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 4px 15px ${s.color}50`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "1.25rem", color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Quick Links</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[{ label: "Home", to: "/" }, { label: "Browse Events", to: "/" }, { label: "My Registrations", to: "/my-registrations" }, { label: "My Profile", to: "/profile" }].map((link, i) => (
              <Link key={i} to={link.to} style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { e.target.style.color = "#ff6b6b"; e.target.style.paddingLeft = "8px"; }}
              onMouseLeave={(e) => { e.target.style.color = "rgba(255,255,255,0.6)"; e.target.style.paddingLeft = "0"; }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "1.25rem", color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Categories</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Workshops", "Seminars", "Hackathons", "Meetups", "Conferences"].map((cat, i) => (
              <span key={i} style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>{cat}</span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "1.25rem", color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Contact Us</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(255,107,107,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HiOutlineMail style={{ color: "#ff6b6b" }} />
              </div>
              contact@eventhub.pk
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(78,205,196,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HiOutlinePhone style={{ color: "#4ecdc4" }} />
              </div>
              +92 300 1234567
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(251,191,36,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HiOutlineLocationMarker style={{ color: "#fbbf24" }} />
              </div>
              Lahore, Pakistan
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "1.25rem 2rem", maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>© 2026 EventHub Pakistan. All rights reserved.</p>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "4px" }}>
          Made with <HiOutlineHeart style={{ color: "#ff6b6b" }} /> in Lahore
        </p>
      </div>
    </footer>
  );
};

export default Footer;
