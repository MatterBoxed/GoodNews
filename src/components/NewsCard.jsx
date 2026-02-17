import { Link } from 'react-router-dom';
import './NewsCard.css';

const NewsCard = ({ article }) => {
  const { id, title, summary, source, date, imageUrl } = article;
  
  return (
    <Link to={`/article/${id}`} className="news-card">
      <div className="news-card-image">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="news-card-content">
        <h3 className="news-card-title">{title}</h3>
        <p className="news-card-summary">{summary}</p>
        <div className="news-card-meta">
          <span className="news-card-source">{source}</span>
          <span className="news-card-date">{date}</span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
