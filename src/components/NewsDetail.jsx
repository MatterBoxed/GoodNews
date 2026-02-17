import { Link } from 'react-router-dom';
import './NewsDetail.css';

const NewsDetail = ({ article }) => {
  const { title, summary, source, date, imageUrl, content, url } = article;
  
  return (
    <div className="news-detail">
      <Link to="/" className="back-button">← Back to News</Link>
      
      <article className="article-content">
        <div className="article-image">
          <img src={imageUrl} alt={title} />
        </div>
        
        <div className="article-header">
          <h1 className="article-title">{title}</h1>
          <div className="article-meta">
            <span className="article-source">{source}</span>
            <span className="article-date">{date}</span>
          </div>
        </div>
        
        <div className="article-body">
          <p className="article-summary">{summary}</p>
          <p className="article-text">{content}</p>
        </div>
        
        {url && (
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="external-link"
          >
            Read full article →
          </a>
        )}
      </article>
    </div>
  );
};

export default NewsDetail;
