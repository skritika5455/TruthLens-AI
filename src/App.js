import React, { useState } from "react";
import "./styles/main.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import LiveNewsSection from "./components/LiveNewsSection";
import StatsSection from "./components/StatsSection";
import AIDashboard3D from "./components/AIDashboard3D";
import AIBootScreen from "./components/AIBootScreen";

/* PAGES */
import Home from "./pages/Home";
import NewsCategories from "./pages/NewsCategories";
import CheckNews from "./pages/CheckNews";
import NewsQuiz from "./pages/NewsQuiz";

function App() {
  /* ===== AI BOOT STATE ===== */
  const [bootDone, setBootDone] = useState(false);

  return (
    <>
      {/* ===============================
          AI BOOT SCREEN
      =============================== */}
      {!bootDone && (
        <AIBootScreen onFinish={() => setBootDone(true)} />
      )}

      {/* ===============================
          MAIN APP AFTER BOOT
      =============================== */}
      {bootDone && (
        <>
          {/* CYBER EFFECT LAYERS */}
          <div className="particles"></div>
          <div className="hologram-bg"></div>
          <div className="jarvis-hud"></div>
          <div className="jarvis-circle"></div>

          {/* NAVBAR */}
          <Navbar />

          {/* ROUTES */}
          <Routes>

            {/* HOME MAIN DASHBOARD */}
            <Route
              path="/"
              element={
                <AIDashboard3D>
                  <HeroSection />
                  <StatsSection />
                  <LiveNewsSection />
                </AIDashboard3D>
              }
            />

            {/* OTHER PAGES */}
            <Route path="/home" element={<Home />} />
            <Route path="/categories" element={<NewsCategories />} />
            <Route path="/check-news" element={<CheckNews />} />
            <Route path="/quiz" element={<NewsQuiz />} />

          </Routes>
        </>
      )}
    </>
  );
}

export default App;
