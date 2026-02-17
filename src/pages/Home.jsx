import { useState, useEffect } from 'react';
import NewsList from '../components/NewsList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { fetchNews } from '../services/newsService';
import './Home.css';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNews();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <div className="home">
      <header className="home-header">
        <h1>🌟 GoodNews</h1>
        <p>Your daily dose of positive news</p>
      </header>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={loadNews} />}
      {!loading && !error && articles.length > 0 && (
        <NewsList articles={articles} />
      )}
      {!loading && !error && articles.length === 0 && (
        <div className="no-articles">
          <p>No articles found. Please try again later.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
