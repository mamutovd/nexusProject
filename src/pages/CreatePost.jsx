import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

export default function CreatePost() {
  const { createPost } = usePosts();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", body: "" });
  const [error, setError] = useState("");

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
    const post = createPost(form);
    navigate(`/details/${post.id}`);
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h1>New Post</h1>
          <p>Share something with the community</p>
        </div>

        <form className="post-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Give your post a title…"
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
              placeholder="What's on your mind?"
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
              Publish →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
