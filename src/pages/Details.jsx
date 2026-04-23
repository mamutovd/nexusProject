import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchItem } from "../api/api";
import { usePosts } from "../context/PostsContext";
import { useFavorites } from "../context/FavoritesContext";
import { useLikes } from "../context/LikesContext";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { timeAgo } from "../utils/timeAgo";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import Comments from "../components/Comments";
import ConfirmModal from "../components/ConfirmModal";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { localPosts, deletePost, togglePrivate } = usePosts();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { toggleLike, isLiked, getLikeCount } = useLikes();
  const { showToast } = useToast();
  const { isAdmin } = useAuth();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const isLocal = id.startsWith("local-");
  const localPost = localPosts.find((p) => p.id === id);
  const saved = item ? isFavorite(item.id) : false;
  const liked = item ? isLiked(item.id) : false;

  useEffect(() => {
    if (isLocal) {
      if (localPost) setItem(localPost);
      else setError("Post not found");
      return;
    }
    fetchItem(id)
      .then(setItem)
      .catch(() => setError("Error loading post"));
  }, [id, localPost, isLocal]);

  const handleDelete = () => {
    deletePost(id);
    showToast("Post deleted!", "error");
    navigate("/list");
  };

  const handleSave = () => {
    if (saved) {
      removeFavorite(item.id);
      showToast("Removed from saved", "error");
    } else {
      addFavorite(item);
      showToast("Saved!");
    }
  };

  const handleLike = () => {
    toggleLike(item.id);
    showToast(liked ? "Like removed" : "Liked!");
  };

  const handleTogglePrivate = () => {
    togglePrivate(id);
    showToast(item.isPrivate ? "Post is now public" : "Post is now private");
  };

  if (error) return <ErrorState message={error} />;
  if (!item) return <LoadingState message="Loading post…" />;

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message="Are you sure you want to delete this post?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className="details-page">
        <Link to="/list" className="back-link">← Back to Feed</Link>

        <article className="post-article">
          <div className="article-header">
            <div className="article-meta">
              <span className="article-badge">
                {item.isPrivate ? "🔒 Private" : "🌐 Public"}
              </span>
              {isAdmin && (
                <span className="admin-badge">👑 Admin</span>
              )}
              <span className="article-user">
                {item.isLocal ? "Posted by You" : `by User #${item.userId}`}
              </span>
              {item.createdAt && (
                <span className="article-time">{timeAgo(item.createdAt)}</span>
              )}
            </div>
            <h1 className="article-title">{item.title}</h1>
          </div>

          <div className="article-divider"></div>
          <p className="article-body">{item.body}</p>

          <div className="article-actions">
            <button
              className={`action-btn ${liked ? "liked" : ""}`}
              onClick={handleLike}
            >
              {liked ? "♥" : "♡"} {getLikeCount(item.id)}
            </button>
            <button className="action-btn" onClick={handleSave}>
              {saved ? "★ Saved" : "☆ Save"}
            </button>
            {(item.isLocal || isAdmin) && (
              <>
                {item.isLocal && (
                  <button className="action-btn" onClick={handleTogglePrivate}>
                    {item.isPrivate ? "🌐 Make Public" : "🔒 Make Private"}
                  </button>
                )}
                <Link to={`/edit/${item.id}`} className="action-btn edit-action">✎ Edit</Link>
                <button className="action-btn delete-action" onClick={() => setShowConfirm(true)}>
                  ✕ Delete
                </button>
              </>
            )}
          </div>
        </article>

        <Comments postId={id} />
      </div>
    </>
  );
}