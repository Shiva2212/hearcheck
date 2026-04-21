import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function HistoryChart({ history }) {
  if (history.length === 0) return null;

  const data = history.map((item, index) => ({
    test: `Test ${index + 1}`,
    score: item.score
  }));

  return (
    <div className="result-card fade-in">
      <h2>Progress Chart</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis
            dataKey="test"
            stroke="#cbd5e1"
          />

          <YAxis
            stroke="#cbd5e1"
            domain={[0, 16000]}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "10px",
              color: "white"
            }}
          />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#22c55e"
            strokeWidth={4}
            dot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HistoryChart;