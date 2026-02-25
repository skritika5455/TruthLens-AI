import React, { useEffect, useState } from "react";
import "../styles/boot.css";

function AIBootScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="boot-screen">
      <h1>🛡 AI CYBER DEFENSE SYSTEM</h1>

      <p>Initializing Security Protocols...</p>

      <div className="boot-bar">
        <div
          className="boot-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <span>{progress}%</span>
    </div>
  );
}

export default AIBootScreen;