import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

export default function EditPost() {
  const { id } = useParams();
  const { localPosts, updatePost } = usePosts();
  const navigate = useNavigate();

  const post = localPosts.find((p) => p.id === id);
  const [form, setForm] = useState({ title: "", body: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (post) setForm({ title: post.title, body: post.body });
  }, [post]);

  if (!post) return (
    <div className="state-container">
      <div className="error-box">
        <span className="error-icon">⚠</span>
        <p>Post not found or not editable</p>
      </div>
    </div>
  );

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) {
      setError("Please fill in all fields");
      return;
    }
    updatePost(id, form);
    navigate(`/details/${id}`);
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h1>Edit Post</h1>
          <p>Update your post content</p>
        </div>

        <form className="post-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              maxLength={120}
            />
            <span className="char-count">{form.title.length}/120</span>
          </div>

          <div className="form-group">
            <label htmlFor="body">Content</label>
            <textarea
              id="body"
              name="body"
              rows={6}
              value={form.body}
              onChange={handleChange}
            />
          </div>

          {error && <div className="form-error">⚠ {error}</div>}

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save changes →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
