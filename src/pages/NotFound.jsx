import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="state-container" style={{ flexDirection: "column", gap: "1rem" }}>
      <div style={{ fontSize: "5rem", opacity: 0.2 }}>◎</div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem" }}>404</h1>
      <p style={{ color: "var(--text-muted)" }}>Page not found</p>
      <Link to="/" className="btn-primary">Go Home →</Link>
    </div>
  );
}