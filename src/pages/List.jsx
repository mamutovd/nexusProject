import { useEffect, useState, useMemo, useCallback } from "react";
import { fetchItems } from "../api/api";
import { Link } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import { useAuth } from "../context/AuthContext";
import PostCard from "../components/PostCard";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import SkeletonCard from "../components/SkeletonCard";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "title_asc", label: "Title A→Z" },
  { value: "title_desc", label: "Title Z→A" },
  { value: "id_asc", label: "ID Ascending" },
  { value: "id_desc", label: "ID Descending" },
];

export default function List() {
  const [allApiPosts, setAllApiPosts] = useState([]);
  const [apiPosts, setApiPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [filter, setFilter] = useState("all");

  const { localPosts, deletePost } = usePosts();
  const { user } = useAuth();

  useEffect(() => {
    fetchItems()
      .then((data) => {
        setAllApiPosts(data);
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        setApiPosts(shuffled.slice(0, 34));
      })
      .catch(() => setError("Error loading data"))
      .finally(() => setLoading(false));
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    const shuffled = [...allApiPosts].sort(() => Math.random() - 0.5);
    setApiPosts(shuffled.slice(0, 34));
    setTimeout(() => setRefreshing(false), 500);
  }, [allApiPosts]);

  const allPosts = useMemo(() => {
    const merged = [...localPosts, ...apiPosts];
    return merged.filter((p) => !p.isPrivate);
  }, [localPosts, apiPosts]);

  const displayed = useMemo(() => {
    let result = filter === "mine" ? localPosts.filter((p) => !p.isPrivate) : allPosts;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.body?.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "title_asc":  return [...result].sort((a, b) => a.title.localeCompare(b.title));
      case "title_desc": return [...result].sort((a, b) => b.title.localeCompare(a.title));
      case "id_asc":     return [...result].sort((a, b) => String(a.id).localeCompare(String(b.id)));
      case "id_desc":    return [...result].sort((a, b) => String(b.id).localeCompare(String(a.id)));
      default:           return result;
    }
  }, [allPosts, localPosts, search, sort, filter]);

  if (loading) return (
    <div className="posts-grid" style={{ marginTop: "1rem" }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );

  if (error) return <ErrorState message={error} />;

  return (
    <div className="list-page">
      <div className="page-header">
        <h2>Community Feed</h2>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button
            className="btn-secondary"
            onClick={handleRefresh}
            disabled={refreshing}
            style={{ padding: "8px 18px", borderRadius: "100px", fontSize: "0.85rem" }}
          >
            {refreshing ? "↻ Loading…" : "↻ Refresh"}
          </button>
          {user && (
            <Link to="/create" className="btn-primary btn-sm">+ New Post</Link>
          )}
        </div>
      </div>

      <div className="list-controls">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search posts…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {user && (
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >All</button>
            <button
              className={`filter-tab ${filter === "mine" ? "active" : ""}`}
              onClick={() => setFilter("mine")}
            >Mine</button>
          </div>
        )}
      </div>

      <div className="results-meta">
        {search
          ? <span>Found <strong>{displayed.length}</strong> result{displayed.length !== 1 ? "s" : ""} for "{search}"</span>
          : <span>{displayed.length} posts</span>
        }
      </div>

      {displayed.length === 0 ? (
        <EmptyState
          message={search ? "No posts match your search" : "No posts yet"}
          hint={search ? "Try a different keyword" : "Be the first to post!"}
        />
      ) : (
        <div className="posts-grid">
          {displayed.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              onDelete={deletePost}
            />
          ))}
        </div>
      )}
    </div>
  );
}