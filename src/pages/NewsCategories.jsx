import React, { useState, useRef } from "react";
import "../styles/category.css";
import { fetchLiveNews } from "../services/newsApi";

/* ===== ALL CATEGORIES ===== */
const categories = [
  {
    title: "Technology",
    icon: "💻",
    query: "technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    title: "Sports",
    icon: "⚽",
    query: "sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
  },
  {
    title: "Health",
    icon: "🏥",
    query: "health",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
  },
  {
    title: "Business",
    icon: "📈",
    query: "business",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  },
  {
    title: "Education",
    icon: "🎓",
    query: "education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Entertainment",
    icon: "🎬",
    query: "entertainment",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  },
  {
    title: "Science",
    icon: "🔬",
    query: "science",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
  },
  {
    title: "World",
    icon: "🌍",
    query: "world",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  },
];

function NewsCategories() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const heroRef = useRef(null);
  const newsRef = useRef(null);

  /* ===== EXPLORE CLICK ===== */
  const handleExplore = async (cat) => {
    setSelectedCategory(cat);
    setLoading(true);

    try {
      const data = await fetchLiveNews(cat.query);
      setArticles(data || []);
    } catch (error) {
      console.error("News fetch error:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }

    setTimeout(() => {
      newsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  /* ===== BACK BUTTON ===== */
  const goBack = () => {
    setSelectedCategory(null);
    setArticles([]);
    heroRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="category-page">

      {/* HERO */}
      <section ref={heroRef}>
        <h1>📰 News Categories</h1>
        <p>Explore live AI-powered news by category</p>
      </section>

      {/* CATEGORY GRID */}
      <div className="category-grid">
        {categories.map((cat, index) => (
          <div className="category-card" key={index}>

            {/* IMAGE */}
            <img
              src={cat.image}
              alt={cat.title}
              className="category-img"
            />

            {/* OVERLAY CONTENT */}
            <div className="category-overlay">
              <h2>{cat.icon} {cat.title}</h2>

              <button onClick={() => handleExplore(cat)}>
                Explore {cat.title}
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* LIVE NEWS SECTION */}
      {selectedCategory && (
        <section ref={newsRef} className="news-section">

          <div className="news-header">
            <button className="back-btn" onClick={goBack}>
              ⬅
            </button>

            <h2>🔥 Live {selectedCategory.title} News</h2>
          </div>

          {loading ? (
            <p>Loading live news...</p>
          ) : (
            <div className="news-grid">

              {articles.length > 0 ? (
                articles.map((article, i) => (
                  <a
                    key={i}
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="news-box"
                  >
                    {article.urlToImage && (
                      <img src={article.urlToImage} alt="news" />
                    )}

                    <div className="news-content">
                      <h3>{article.title}</h3>
                      <p>{article.description}</p>
                      <span className="news-meta">
                        {article.source?.name || "Live News"}
                      </span>
                    </div>
                  </a>
                ))
              ) : (
                <p>No news found.</p>
              )}

            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default NewsCategories;