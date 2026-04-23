export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-top">
        <div className="skeleton skeleton-avatar" />
        <div className="skeleton-meta">
          <div className="skeleton skeleton-line short" />
          <div className="skeleton skeleton-line shorter" />
        </div>
      </div>
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line medium" />
      <div className="skeleton skeleton-line short" />
    </div>
  );
}