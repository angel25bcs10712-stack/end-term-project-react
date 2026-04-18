import { generateInsights } from "../utils/stats";

export default function Insights({ sessions }) {
  const insights = generateInsights(sessions);

  return (
    <div>
      <h2>Insights</h2>
      {insights.map((i, idx) => (
        <div key={idx}>{i}</div>
      ))}
    </div>
  );
}