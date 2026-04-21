function ResultCard({ highestHeard }) {
  let message = "";
  let score = 0;

  if (highestHeard >= 16000) {
    message = "Excellent high-frequency hearing.";
    score = 95;
  } else if (highestHeard >= 12000) {
    message = "Good hearing range for most adults.";
    score = 80;
  } else if (highestHeard >= 8000) {
    message = "Average hearing range.";
    score = 60;
  } else {
    message = "Below average. Consider reducing noise exposure.";
    score = 40;
  }

  return (
    <div className="result-card fade-in">
      <h2>Test Completed</h2>

      <p>Your highest audible frequency:</p>

      <h1>{highestHeard} Hz</h1>

      <p>{message}</p>

      <div className="score-box">
        <p>Hearing Score</p>
        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${score}%` }}
          ></div>
        </div>
        <span>{score}/100</span>
      </div>

      <small className="disclaimer">
        This is not a medical diagnosis.
      </small>
    </div>
  );
}

export default ResultCard;