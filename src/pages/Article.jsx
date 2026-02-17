import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import NewsDetail from '../components/NewsDetail';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { fetchNewsById } from '../services/newsService';
import './Article.css';

const Article = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadArticle = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNewsById(id);
      setArticle(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadArticle();
  }, [loadArticle]);

  return (
    <div className="article-page">
      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={loadArticle} />}
      {!loading && !error && article && (
        <NewsDetail article={article} />
      )}
    </div>
  );
};

export default Article;
