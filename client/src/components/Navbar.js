import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiOutlineCalendar, HiOutlineHome, HiOutlineUser, HiOutlineLogout, HiOutlineViewGrid, HiOutlineLogin } from "react-icons/hi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="brand-icon">
          <HiOutlineCalendar />
        </div>
        EventHub
      </Link>

      <div className="navbar-links">
        <Link to="/" className={isActive("/")}>
          <HiOutlineHome />
          <span>Home</span>
        </Link>

        {user ? (
          <>
            {user.role === "admin" ? (
              <Link to="/admin" className={isActive("/admin")}>
                <HiOutlineViewGrid />
                <span>Dashboard</span>
              </Link>
            ) : (
              <Link to="/my-registrations" className={isActive("/my-registrations")}>
                <HiOutlineCalendar />
                <span>My Events</span>
              </Link>
            )}

            <Link to="/profile" className={isActive("/profile")}>
              <HiOutlineUser />
              <span>{user.name}</span>
            </Link>

            <button onClick={logout} className="nav-logout">
              <HiOutlineLogout />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link nav-btn">
              <HiOutlineLogin />
              <span>Login</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
