function History({ history }) {
  if (history.length === 0) return null;

  return (
    <div className="result-card fade-in">
      <h2>Previous Results</h2>

      {history.slice().reverse().map((item, index) => (
        <p key={index}>
          {item.score} Hz — {item.date}
        </p>
      ))}
    </div>
  );
}

export default History;