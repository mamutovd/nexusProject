import { useState } from "react";
import { Link } from "react-router-dom";
import { useLikes } from "../context/LikesContext";
import { usePosts } from "../context/PostsContext";
import { useToast } from "../context/ToastContext";
import { timeAgo } from "../utils/timeAgo";
import ConfirmModal from "./ConfirmModal";
import { useAuth } from "../context/AuthContext";

const COLORS = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F"];

export default function PostCard({ post, index = 0, onDelete }) {
  const color = COLORS[index % COLORS.length];
  const initials = post.isLocal ? "ME" : `U${post.userId}`;
  const { toggleLike, isLiked, getLikeCount } = useLikes();
  const { togglePrivate } = usePosts();
  const { showToast } = useToast();
  const { user, isAdmin } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);
  const liked = isLiked(post.id);

  const handleDelete = () => {
    onDelete?.(post.id);
    showToast("Post deleted!", "error");
    setShowConfirm(false);
  };

  const handleTogglePrivate = () => {
    togglePrivate(post.id);
    showToast(post.isPrivate ? "Post is now public" : "Post is now private");
  };

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message="Are you sure you want to delete this post?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className="post-card" style={{ "--accent-card": color }}>
        <div className="post-top">
          <div className="post-avatar" style={{ background: color }}>
            {initials}
          </div>
          <div className="post-meta">
            <span className="post-user">
              {post.isLocal ? "You" : `User #${post.userId}`}
              {post.isPrivate && <span className="private-badge">🔒 Private</span>}
            </span>
            <span className="post-id">
              {post.createdAt ? timeAgo(post.createdAt) : `Post #${post.id}`}
            </span>
          </div>
          {(post.isLocal || isAdmin) && (
            <div className="post-actions-top">
              {post.isLocal && (
                <button
                className="icon-btn"
                onClick={handleTogglePrivate}
                title={post.isPrivate ? "Make public" : "Make private"}
                >
                  {post.isPrivate ? "🔒" : "🌐"}
                  </button>
                )}
                <Link to={`/edit/${post.id}`} className="icon-btn edit-btn" title="Edit">✎</Link>
                <button onClick={() => setShowConfirm(true)} className="icon-btn delete-btn" title="Delete">✕</button>
                </div>
              )}
        </div>

        <Link to={`/details/${post.id}`} className="post-title">
          {post.title}
        </Link>

        <p className="post-preview">{post.body?.slice(0, 90)}…</p>

        <div className="post-footer">
          <Link to={`/details/${post.id}`} className="read-more">Read more →</Link>
          <button
            className={`action-btn ${liked ? "liked" : ""}`}
            onClick={(e) => { e.preventDefault(); toggleLike(post.id); }}
            style={{ padding: "4px 12px", fontSize: "0.82rem" }}
          >
            {liked ? "♥" : "♡"} {getLikeCount(post.id)}
          </button>
        </div>
      </div>
    </>
  );
}