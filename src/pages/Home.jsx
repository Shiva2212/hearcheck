import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TestCard from "../components/TestCard";
import ResultCard from "../components/ResultCard";
import ProgressBar from "../components/ProgressBar";
import History from "../components/History";
import HistoryChart from "../components/HistoryChart";
import { frequencies } from "../data/frequencies";

function Home() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [heardList, setHeardList] = useState([]);
  const [finished, setFinished] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const old =
      JSON.parse(localStorage.getItem("history")) || [];
    setHistory(old);
  }, []);

  const startTest = () => {
    setStarted(true);
    setFinished(false);
    setIndex(0);
    setHeardList([]);
  };

  const handleAnswer = (heard) => {
    if (heard) {
      setHeardList((prev) => [...prev, frequencies[index]]);
    }

    if (index < frequencies.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const highestHeard =
    heardList.length > 0 ? Math.max(...heardList) : 0;

  useEffect(() => {
    if (finished && highestHeard > 0) {
      const old =
        JSON.parse(localStorage.getItem("history")) || [];

      const updated = [
        ...old,
        {
          score: highestHeard,
          date: new Date().toLocaleString(),
        },
      ];

      localStorage.setItem(
        "history",
        JSON.stringify(updated)
      );

      setHistory(updated);
    }
  }, [finished]);

  return (
    <div>
      <Navbar />
      <Hero />

      <div className="center">
        <button onClick={() => setSoundOn(!soundOn)}>
          {soundOn ? "🔊 Sound On" : "🔇 Sound Off"}
        </button>
      </div>

      {!started && !finished && (
        <div className="center">
          <button onClick={startTest}>
            Start Free Hearing Test
          </button>
        </div>
      )}

      {started && !finished && (
        <div className="center">
          <ProgressBar
            current={index + 1}
            total={frequencies.length}
          />

          <TestCard
            frequency={frequencies[index]}
            onAnswer={handleAnswer}
            soundOn={soundOn}
          />
        </div>
      )}

      {finished && (
        <div className="center">
          <ResultCard highestHeard={highestHeard} />

          <button onClick={startTest}>
            Retake Test
          </button>

          <button onClick={() => window.print()}>
            Download Report
          </button>
        </div>
      )}

      <div className="center">
        <History history={history} />
      </div>

      <div className="center">
        <HistoryChart history={history} />
      </div>

      <footer className="footer">
        Built by Shiva Sharma
      </footer>
    </div>
  );
}

export default Home;