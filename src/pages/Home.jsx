import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-badge">✦ Social Platform</div>
        <h1 className="hero-title">
          Connect with
          <br />
          <span className="gradient-text">the world</span>
        </h1>
        <p className="hero-subtitle">
          Discover stories, share ideas, and build meaningful connections
          with people around the globe.
        </p>
        <div className="hero-actions">
          {user ? (
            <>
              <Link to="/list" className="btn-primary">Explore Feed →</Link>
              <Link to="/create" className="btn-secondary">+ Create Post</Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn-primary">Get Started →</Link>
              <Link to="/login" className="btn-secondary">Sign in</Link>
            </>
          )}
        </div>
      </div>

      <div className="stats-row">
        {[
          { value: "10K+", label: "Posts" },
          { value: "50K+", label: "Users" },
          { value: "∞", label: "Connections" },
        ].map(({ value, label }) => (
          <div key={label} className="stat-card">
            <span className="stat-value">{value}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="features-grid">
        {[
          { icon: "◈", title: "Live Feed", desc: "Real-time posts from the community" },
          { icon: "◉", title: "Profiles", desc: "Personalized user profiles" },
          { icon: "✦", title: "Discover", desc: "Explore trending content" },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
