import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../hooks/useTheme";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Home", icon: "⌂" },
    { to: "/list", label: "Feed", icon: "◈" },
    ...(user ? [
      { to: "/create", label: "Post", icon: "+" },
      { to: "/dashboard", label: "Dashboard", icon: "▦" },
      { to: "/favorites", label: "Saved", icon: "★" },
      { to: "/profile", label: "Profile", icon: "◎" },
    ] : []),
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="brand-icon">◉</span>
          <span className="brand-name">Nexus</span>
        </div>

        {/* Desktop links */}
        <div className="navbar-links desktop-only">
          {links.map(({ to, label, icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${location.pathname === to ? "active" : ""}`}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
            </Link>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="navbar-user desktop-only">
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === "dark" ? "☀" : "☽"}
          </button>
          {user ? (
            <div className="user-menu">
              <div className="avatar" title={user.username}>{user.avatar}</div>
              <button className="logout-btn" onClick={handleLogout}>Sign out</button>
            </div>
          ) : (
            <Link to="/login" className="login-btn">Sign in →</Link>
          )}
        </div>

        {/* Mobile right side */}
        <div className="mobile-only navbar-mobile-right">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀" : "☽"}
          </button>
          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={closeMenu}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span className="brand-icon">◉</span>
              <span className="brand-name">Nexus</span>
              <button className="mobile-close" onClick={closeMenu}>✕</button>
            </div>

            {user && (
              <div className="mobile-user-info">
                <div className="avatar">{user.avatar}</div>
                <span>{user.username}</span>
              </div>
            )}

            <div className="mobile-links">
              {links.map(({ to, label, icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`mobile-link ${location.pathname === to ? "active" : ""}`}
                  onClick={closeMenu}
                >
                  <span className="mobile-link-icon">{icon}</span>
                  <span>{label}</span>
                </Link>
              ))}
            </div>

            <div className="mobile-menu-footer">
              {user ? (
                <button className="btn-danger" style={{ width: "100%", borderRadius: "var(--radius-sm)" }} onClick={handleLogout}>
                  Sign out
                </button>
              ) : (
                <Link to="/login" className="btn-primary btn-full" onClick={closeMenu}>
                  Sign in →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}