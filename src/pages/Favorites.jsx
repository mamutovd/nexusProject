import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="list-page">
      <div className="page-header">
        <h2>Saved Posts</h2>
        <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
          {favorites.length} saved
        </span>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          message="No saved posts yet"
          hint="Click ★ Save on any post to add it here"
        />
      ) : (
        <div className="posts-grid">
          {favorites.map((post, i) => (
            <div key={post.id} className="post-card">
              <Link to={`/details/${post.id}`} className="post-title">
                {post.title}
              </Link>
              <p className="post-preview">{post.body?.slice(0, 90)}…</p>
              <div className="post-footer">
                <Link to={`/details/${post.id}`} className="read-more">Read more →</Link>
                <button
                  className="action-btn"
                  onClick={() => removeFavorite(post.id)}
                  style={{ padding: "4px 12px", fontSize: "0.8rem" }}
                >
                  ✕ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}