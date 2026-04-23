export default function EmptyState({ message = "Nothing here yet", hint }) {
  return (
    <div className="state-container">
      <div className="empty-box">
        <span className="empty-icon">◎</span>
        <p className="empty-msg">{message}</p>
        {hint && <p className="empty-hint">{hint}</p>}
      </div>
    </div>
  );
}
