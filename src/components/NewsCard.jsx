import React, { useEffect, useState } from "react";
import { predictNews } from "../services/aiService";

import "../styles/newscard.css";

function NewsCard({ data }) {

  const [ai, setAi] = useState(null);

  // ===== AI ANALYSIS =====
  useEffect(() => {
    async function runAI() {
      if (!data?.title) return;
      const result = await predictNews(data.title);
      setAi(result);
    }

    runAI();
  }, [data]);

  // ===== AI VOICE (DEFAULT / MALE STYLE) =====
  const speakNews = (text) => {
    if (!text) return;

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    // default browser voice (mostly male)
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  const stopVoice = () => {
    window.speechSynthesis.cancel();
  };

  // ===== LOADING UI =====
  if (!ai) {
    return (
      <div className="news-card loading">
        <div className="ai-typing">AI analyzing...</div>
      </div>
    );
  }

  return (
    <div className="news-card">

      <img
        src={data.urlToImage || "https://via.placeholder.com/300"}
        alt="news"
      />

      <h3>{data.title}</h3>

      {/* 🔊 AI VOICE CONTROLS */}
      <div className="voice-controls">
        <button onClick={() => speakNews(data.title)}>
          🔊 AI Read
        </button>

        <button onClick={stopVoice}>
          ⏹ Stop
        </button>
      </div>

      <div className={`badge ${ai.prediction?.toLowerCase()}`}>
        {ai.prediction || "Unknown"}
      </div>

      <div className="confidence">
        <div
          className="confidence-fill"
          style={{ width: `${ai.confidence || 50}%` }}
        />
      </div>

      <p>Confidence: {ai.confidence || 50}%</p>
      <p>Risk: {ai.risk || "Medium"}</p>

      <a href={data.url} target="_blank" rel="noreferrer">
        Read Full News →
      </a>

    </div>
  );
}

export default NewsCard;