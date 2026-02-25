import React from "react";
import "../styles/liveticker.css";

function LiveTicker({ articles = [] }) {
  if (!articles.length) return null;

  return (
    <div className="live-ticker">
      <div className="ticker-track">
        {articles.map((a, i) => (
          <span key={i} className="ticker-item">
            ⚡ {a.title}
          </span>
        ))}
      </div>
    </div>
  );
}

export default LiveTicker;