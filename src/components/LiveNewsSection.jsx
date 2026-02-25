import React, { useEffect, useState, useCallback } from "react";
import { fetchLiveNews } from "../services/newsApi";
import NewsCard from "./NewsCard";
import "../styles/livesection.css";
import LiveTicker from "./LiveTicker";

function LiveNewsSection() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);
  

  const loadNews = useCallback(async () => {
    setLoading(true);
    const data = await fetchLiveNews(category);
    setArticles(data || []);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    loadNews();

    const interval = setInterval(() => {
      loadNews();
    }, 15000);

    return () => clearInterval(interval);
  }, [loadNews]);

  return (
    <section className="live-news">

      <h2>Live News Monitoring 🔴</h2>
       <LiveTicker articles={articles} />
      

      <div className="categories">
        {["General", "Technology", "Business", "Sports", "Health"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={category === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>
<div className="auto-slide">
  {articles.slice(0,5).map((n,i)=>(
    <p key={i}>⚡ {n.title}</p>
  ))}
</div>
      {loading ? (
        <div className="loading">AI fetching live news...</div>
      ) : (
        <div className="news-grid">
          {articles.map((item, i) => (
            <NewsCard key={i} data={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default LiveNewsSection;