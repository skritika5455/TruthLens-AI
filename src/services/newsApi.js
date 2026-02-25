const API_KEY = process.env.REACT_APP_NEWS_API_KEY;

export async function fetchLiveNews(category = "general") {
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    return data.articles || [];
  } catch (err) {
    console.error("News fetch error:", err);
    return [];
  }
}