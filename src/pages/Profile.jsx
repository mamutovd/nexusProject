import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import { useFavorites } from "../context/FavoritesContext";
import { useLikes } from "../context/LikesContext";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user } = useAuth();
  const { localPosts, deletePost } = usePosts();
  const { favorites } = useFavorites();
  const { isLiked } = useLikes();

  const totalLikes = localPosts.filter((p) => isLiked(p.id)).length;

  return (
    <div className="profile-page">

      {/* Cover */}
      <div className="profile-cover">
        <div className="profile-cover-bg" />
        <div className="profile-avatar-wrap">
          <div className="profile-avatar">{user.avatar}</div>
        </div>
      </div>

      {/* Info Card */}
      <div className="profile-info-card">
        <div className="profile-info-top">
          <div>
            <h1 className="profile-name">{user.username}</h1>
            <p className="profile-bio">Member of Nexus</p>
          </div>
          <Link to="/create" className="btn-primary btn-sm">+ New Post</Link>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-value">{localPosts.length}</span>
            <span className="profile-stat-label">Posts</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">{favorites.length}</span>
            <span className="profile-stat-label">Saved</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">{totalLikes}</span>
            <span className="profile-stat-label">Liked</span>
          </div>
        </div>
      </div>

      {/* My Posts */}
      <div className="profile-section">
        <h2 className="profile-section-title">My Posts</h2>
        {localPosts.length === 0 ? (
          <div className="profile-empty">
            <span>◎</span>
            <p>No posts yet</p>
            <Link to="/create" className="btn-primary btn-sm">Create first post</Link>
          </div>
        ) : (
          <div className="posts-grid">
            {localPosts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-top">
                  <div className="post-avatar" style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}>
                    {user.avatar}
                  </div>
                  <div className="post-meta">
                    <span className="post-user">You</span>
                    <span className="post-id">Post #{String(post.id).replace("local-", "")}</span>
                  </div>
                  <div className="post-actions-top">
                    <Link to={`/edit/${post.id}`} className="icon-btn edit-btn">✎</Link>
                    <button className="icon-btn delete-btn" onClick={() => deletePost(post.id)}>✕</button>
                  </div>
                </div>
                <Link to={`/details/${post.id}`} className="post-title">{post.title}</Link>
                <p className="post-preview">{post.body?.slice(0, 90)}…</p>
                <div className="post-footer">
                  <Link to={`/details/${post.id}`} className="read-more">Read more →</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Saved Posts */}
      <div className="profile-section">
        <h2 className="profile-section-title">Saved Posts</h2>
        {favorites.length === 0 ? (
          <div className="profile-empty">
            <span>★</span>
            <p>No saved posts yet</p>
          </div>
        ) : (
          <div className="posts-grid">
            {favorites.map((post) => (
              <div key={post.id} className="post-card">
                <Link to={`/details/${post.id}`} className="post-title">{post.title}</Link>
                <p className="post-preview">{post.body?.slice(0, 90)}…</p>
                <div className="post-footer">
                  <Link to={`/details/${post.id}`} className="read-more">Read more →</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}