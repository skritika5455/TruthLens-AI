import React, { useState } from "react";
import { predictNews } from "../services/aiService";
import "../styles/manualprediction.css";

function ManualPrediction() {

  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!text) return;

    setLoading(true);

    const aiResult = await predictNews(text);

    setResult(aiResult);
    setLoading(false);
  };

  return (
    <div className="manual-box">

      <h2>🧠 AI News Monitoring</h2>

      <textarea
        placeholder="Paste news headline or content here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handlePredict}>
        Start Monitoring
      </button>

      {loading && <p>AI analyzing...</p>}

      {result && (
        <div className="result-box">
          <h3>{result.prediction}</h3>
          <p>Confidence: {result.confidence}%</p>
          <p>Risk: {result.risk}</p>
        </div>
      )}

    </div>
  );
}

export default ManualPrediction;