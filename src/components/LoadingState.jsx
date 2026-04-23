export default function LoadingState({ message = "Loading..." }) {
  return (
    <div className="state-container">
      <div className="loader">
        <div className="loader-ring"></div>
        <p>{message}</p>
      </div>
    </div>
  );
}
