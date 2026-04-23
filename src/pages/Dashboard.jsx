import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const { localPosts } = usePosts();
  const { favorites } = useFavorites();

  return (
    <div className="details-page">
      <h1 className="article-title">Dashboard</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        Welcome back, <strong>{user.username}</strong>
      </p>

      <div className="stats-row" style={{ marginBottom: "2rem" }}>
        <div className="stat-card">
          <span className="stat-value">{localPosts.length}</span>
          <span className="stat-label">My Posts</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{favorites.length}</span>
          <span className="stat-label">Saved</span>
        </div>
      </div>

      <div className="post-article">
        <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "1rem" }}>
          Recent Posts
        </h3>
        {localPosts.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No posts yet</p>
        ) : (
          localPosts.slice(0, 5).map((post) => (
            <div key={post.id} style={{ padding: "0.75rem 0", borderBottom: "1px solid var(--border)" }}>
              <Link to={`/details/${post.id}`} className="post-title">
                {post.title}
              </Link>
            </div>
          ))
        )}
        <Link to="/create" className="btn-primary" style={{ marginTop: "1rem", display: "inline-flex" }}>
          + New Post
        </Link>
      </div>
    </div>
  );
}