import { playTone } from "../utils/playTone";

function TestCard({ frequency, onAnswer, soundOn }) {
  const handlePlay = () => {
    if (soundOn) {
      playTone(frequency);
    }
  };

  return (
    <div className="test-card fade-in">
      <h2>{frequency} Hz</h2>

      <button onClick={handlePlay}>
        Play Sound
      </button>

      <div className="answer-buttons">
        <button onClick={() => onAnswer(true)}>
          Heard
        </button>

        <button onClick={() => onAnswer(false)}>
          Not Heard
        </button>
      </div>
    </div>
  );
}

export default TestCard;