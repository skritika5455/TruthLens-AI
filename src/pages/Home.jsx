import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import LiveNewsSection from "../components/LiveNewsSection";
import "../styles/main.css";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <LiveNewsSection />
    </>
  );
}

export default Home;