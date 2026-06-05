import { Link } from "react-router-dom";
import { HiOutlineHome, HiOutlineSearch } from "react-icons/hi";

const NotFound = () => {
  return (
    <div style={{
      minHeight: "calc(100vh - 72px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)",
      position: "relative",
      overflow: "hidden",
      padding: "2rem",
    }}>
      {/* Floating Orbs */}
      <div style={{
        position: "absolute", top: "20%", left: "15%", width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(255,107,107,0.12) 0%, transparent 70%)",
        borderRadius: "50%", animation: "float 6s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "15%", right: "10%", width: "200px", height: "200px",
        background: "radial-gradient(circle, rgba(78,205,196,0.1) 0%, transparent 70%)",
        borderRadius: "50%", animation: "float 8s ease-in-out infinite reverse",
      }} />

      <div style={{
        textAlign: "center", position: "relative", zIndex: 1,
        animation: "fadeInUp 0.6s ease",
      }}>
        <div style={{
          fontSize: "8rem", fontWeight: 700,
          fontFamily: "'Playfair Display', serif",
          background: "linear-gradient(135deg, #ff6b6b, #ff8e53, #fbbf24)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1, marginBottom: "1rem",
        }}>
          404
        </div>
        <h2 style={{
          color: "white", fontFamily: "'Playfair Display', serif",
          fontSize: "1.8rem", marginBottom: "0.75rem",
        }}>
          Page Not Found
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.6)", fontSize: "1rem",
          maxWidth: "400px", margin: "0 auto 2rem",
          lineHeight: 1.7,
        }}>
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Link to="/" className="btn" style={{
            background: "linear-gradient(135deg, #ff6b6b, #ff8e53)",
            color: "white", padding: "14px 28px", borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(255,107,107,0.4)",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <HiOutlineHome /> Go Home
          </Link>
          <Link to="/" className="btn" style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white", padding: "14px 28px", borderRadius: "12px",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <HiOutlineSearch /> Browse Events
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
