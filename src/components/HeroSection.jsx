
import { predictNews } from "../services/aiService";
import React, { useState } from "react";
import "../styles/herosection.css";

function HeroSection() {

  const [showManual, setShowManual] = useState(false);
  const [manualText, setManualText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!manualText.trim()) return;

    setLoading(true);

    const aiResult = await predictNews(manualText);

    setResult(aiResult);
    setLoading(false);
  };

  return (
    <section className="hero">

      <h1>AI Powered Fake News Detection</h1>

      <p>
        Monitor live news streams and detect misinformation
        instantly using advanced AI analysis.
      </p>

      <p className="live-status">
        🟢 AI Monitoring Active — Updating every 15 seconds
      </p>

      {/* START BUTTON */}
      <button
        className="hero-btn"
        onClick={() => setShowManual(true)}
      >
        Start Monitoring
      </button>

      {/* MANUAL PREDICTION PANEL */}
      {showManual && (
        <div className="manual-box">

          <h2>🧠 AI News Monitoring</h2>

          {/* TEXT INPUT */}
          <textarea
            placeholder="Paste news headline or content here..."
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
          />

          <div className="manual-buttons">

            {/* PREDICT BUTTON */}
            <button
              className="predict-btn"
              onClick={handlePredict}
            >
              {loading ? "AI Analyzing..." : "Predict"}
            </button>

            {/* CLOSE BUTTON */}
            <button
              className="close-btn"
              onClick={() => {
                setShowManual(false);
                setResult(null);
                setManualText("");
              }}
            >
              Close
            </button>

          </div>

          {/* RESULT BOX */}
          {result && (
            <div className="result-box">
             
              <h3>
                Prediction:
                <span className={result.prediction.toLowerCase()}>
                  {" "}{result.prediction}
                </span>
              </h3>

              <p>Confidence: {result.confidence}%</p>
              <p>Risk Level: {result.risk}</p>

            </div>
          )}

        </div>
      )}

    </section>
  );
}

export default HeroSection;