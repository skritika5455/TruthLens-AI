import React, { useState } from "react";
import "../styles/checknews.css";

function CheckNews() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ===== REAL AI DETECTION (BACKEND CALL) ===== */
  const detectNews = async () => {
    if (!input.trim()) return;

    try {
      setLoading(true);
      setError("");

      // 🔥 CALL YOUR BACKEND
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: input })
      });

      const data = await res.json();

      const prediction = {
        text: input,
        status: data.status,
        confidence: data.confidence
      };

      setResult(prediction);

      // save limited history (max 5)
      const updatedHistory = [prediction, ...history].slice(0, 5);
      setHistory(updatedHistory);

      setInput("");

    } catch (err) {
      setError("❌ AI Server not running or error occurred.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ===== DELETE HISTORY ===== */
  const deleteHistory = (index) => {
    const updated = history.filter((_, i) => i !== index);
    setHistory(updated);
  };

  return (
    <div className="check-page">

      <h1>🔎 Check News</h1>
      <p>Paste any news here to verify using AI.</p>

      {/* INPUT */}
      <div className="check-box">
        <textarea
          placeholder="Paste news text here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={detectNews} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze with AI"}
        </button>
      </div>

      {/* ERROR */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* RESULT */}
      {result && (
        <div className="result-card">
          <h2>🤖 AI Prediction</h2>
          <h3>{result.status}</h3>
          <p>Confidence: {result.confidence}%</p>
        </div>
      )}

      {/* HISTORY */}
      {history.length > 0 && (
        <div className="history-section">
          <h2>🕘 Past Searches</h2>

          {history.map((item, index) => (
            <div className="history-card" key={index}>
              <p>{item.text.slice(0, 80)}...</p>
              <span>{item.status}</span>

              <button
                className="delete-btn"
                onClick={() => deleteHistory(index)}
              >
                ✖
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default CheckNews;