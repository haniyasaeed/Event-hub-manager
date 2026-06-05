import { useAuth } from "../context/AuthContext";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineShieldCheck,
  HiOutlineCalendar,
} from "react-icons/hi";

const Profile = () => {
  const { user } = useAuth();

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="page-container" style={{ maxWidth: "600px" }}>
      <div className="page-header">
        <h1>👤 My Profile</h1>
        <p>Your account information</p>
      </div>

      <div style={{
        background: "white",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-md)",
      }}>
        {/* Profile Header */}
        <div style={{
          background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
          padding: "2.5rem",
          textAlign: "center",
          color: "white",
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1rem",
            fontSize: "2rem",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
          }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "4px" }}>
            {user?.name}
          </h2>
          <span style={{
            display: "inline-block",
            padding: "4px 14px",
            background: "rgba(255,255,255,0.15)",
            borderRadius: "20px",
            fontSize: "0.85rem",
            marginTop: "8px",
          }}>
            {user?.role === "admin" ? "🛡️ Administrator" : "👤 Member"}
          </span>
        </div>

        {/* Profile Details */}
        <div style={{ padding: "1.5rem" }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px 16px",
              background: "var(--bg-secondary)",
              borderRadius: "var(--radius-sm)",
            }}>
              <HiOutlineUser size={22} style={{ color: "var(--accent)", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Full Name
                </div>
                <div style={{ fontWeight: 500, marginTop: "2px" }}>{user?.name}</div>
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px 16px",
              background: "var(--bg-secondary)",
              borderRadius: "var(--radius-sm)",
            }}>
              <HiOutlineMail size={22} style={{ color: "var(--accent)", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Email Address
                </div>
                <div style={{ fontWeight: 500, marginTop: "2px" }}>{user?.email}</div>
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px 16px",
              background: "var(--bg-secondary)",
              borderRadius: "var(--radius-sm)",
            }}>
              <HiOutlineShieldCheck size={22} style={{ color: "var(--accent)", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Account Role
                </div>
                <div style={{ fontWeight: 500, marginTop: "2px", textTransform: "capitalize" }}>
                  {user?.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
