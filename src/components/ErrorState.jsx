export default function ErrorState({ message = "Something went wrong" }) {
  return (
    <div className="state-container">
      <div className="error-box">
        <span className="error-icon">⚠</span>
        <p>{message}</p>
      </div>
    </div>
  );
}
