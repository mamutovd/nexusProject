import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Comments({ postId }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [apiComments, setApiComments] = useState([]);
  const [localComments, setLocalComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  const isLocal = String(postId).startsWith("local-");

  useEffect(() => {
    if (isLocal) { setLoading(false); return; }
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((r) => r.json())
      .then((data) => setApiComments(data.slice(0, 5)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const comment = {
      id: Date.now(),
      name: user.username,
      email: `${user.username}@nexus.com`,
      body: text,
      isLocal: true,
    };
    setLocalComments((prev) => [comment, ...prev]);
    setText("");
    showToast("Comment added!");
  };

  const allComments = [...localComments, ...apiComments];

  return (
    <div className="comments-section">
      <h3 className="comments-title">
        Comments <span className="comments-count">{allComments.length}</span>
      </h3>

      {user && (
        <form className="comment-form" onSubmit={handleSubmit}>
          <div className="comment-input-wrap">
            <div className="comment-avatar">{user.avatar}</div>
            <input
              className="comment-input"
              placeholder="Write a comment…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary btn-sm" style={{ alignSelf: "flex-end" }}>
            Post
          </button>
        </form>
      )}

      {loading ? (
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Loading comments…</p>
      ) : allComments.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No comments yet</p>
      ) : (
        <div className="comments-list">
          {allComments.map((c) => (
            <div key={c.id} className={`comment-card ${c.isLocal ? "comment-mine" : ""}`}>
              <div className="comment-header">
                <div className="comment-avatar-sm">
                  {c.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <span className="comment-name">{c.name}</span>
                  <span className="comment-email">{c.email}</span>
                </div>
              </div>
              <p className="comment-body">{c.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}