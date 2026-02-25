import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2>🛡 TruthLens AI</h2>

      <div className="links">

        {/* HOME → MAIN PAGE */}
        <span onClick={() => navigate("/")}>
          Home
        </span>

        {/* NEWS CATEGORIES */}
        <span onClick={() => navigate("/categories")}>
          News Categories
        </span>

        {/* CHECK NEWS */}
        <span onClick={() => navigate("/check-news")}>
          Check News
        </span>

        {/* QUIZ */}
        <span onClick={() => navigate("/quiz")}>
          News Quiz
        </span>

      </div>
    </nav>
  );
}

export default Navbar;