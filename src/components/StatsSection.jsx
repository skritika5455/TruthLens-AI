import "../styles/stats.css";

function StatsSection() {
  return (
    <div className="stats container">
      <div className="stat-card">
        <h2>12K+</h2>
        <p>News Analyzed</p>
      </div>

      <div className="stat-card">
        <h2>96%</h2>
        <p>AI Accuracy</p>
      </div>

      <div className="stat-card">
        <h2>Live</h2>
        <p>Monitoring Active</p>
      </div>
    </div>
  );
}

export default StatsSection;