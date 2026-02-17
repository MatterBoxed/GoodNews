// Mock positive news data
const mockNewsData = [
  {
    id: 1,
    title: "Scientists Discover New Coral Reef Protection Method",
    summary: "Marine biologists have developed an innovative technique to protect coral reefs from climate change, showing promising results in initial trials.",
    source: "Science Daily",
    date: "2024-02-15",
    url: "https://example.com/coral-protection",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
    content: "In a groundbreaking study, researchers have found a new way to protect coral reefs using bio-engineered microorganisms that help corals adapt to warmer waters. This discovery could save thousands of coral species from extinction."
  },
  {
    id: 2,
    title: "Global Renewable Energy Adoption Reaches Record High",
    summary: "Solar and wind power installations exceeded expectations this year, marking a significant milestone in the fight against climate change.",
    source: "Energy News",
    date: "2024-02-14",
    url: "https://example.com/renewable-energy",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400",
    content: "Renewable energy capacity has grown by 50% over the past year, with solar panels and wind turbines becoming more affordable and efficient. Countries around the world are committing to carbon-neutral goals."
  },
  {
    id: 3,
    title: "New Medical Breakthrough in Cancer Treatment",
    summary: "Researchers announce successful trials of a revolutionary cancer treatment that shows 90% effectiveness with minimal side effects.",
    source: "Medical Times",
    date: "2024-02-13",
    url: "https://example.com/cancer-breakthrough",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400",
    content: "A new immunotherapy treatment has shown remarkable results in clinical trials, offering hope to millions of cancer patients worldwide. The treatment works by training the immune system to recognize and destroy cancer cells."
  },
  {
    id: 4,
    title: "Community Garden Initiative Transforms Urban Neighborhoods",
    summary: "Local communities report increased well-being and stronger social bonds after starting neighborhood garden projects.",
    source: "Community News",
    date: "2024-02-12",
    url: "https://example.com/community-gardens",
    imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
    content: "Urban gardening projects are bringing communities together while providing fresh, healthy produce. Studies show these gardens reduce stress and improve mental health among participants."
  },
  {
    id: 5,
    title: "Tech Company Develops Ocean Plastic Cleanup System",
    summary: "Innovative new technology removes microplastics from ocean water, helping to restore marine ecosystems.",
    source: "Tech Today",
    date: "2024-02-11",
    url: "https://example.com/ocean-cleanup",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
    content: "A startup has created an efficient system that filters microplastics from ocean water without harming marine life. The technology is being deployed in multiple locations worldwide."
  },
  {
    id: 6,
    title: "Education Program Helps Thousands Learn Coding Skills",
    summary: "Free online platform empowers people from underserved communities to start careers in technology.",
    source: "Education Weekly",
    date: "2024-02-10",
    url: "https://example.com/coding-education",
    imageUrl: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400",
    content: "A non-profit organization has launched a successful program that has trained over 10,000 people in software development, with 80% finding employment in the tech industry."
  }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch news articles
 * Uses News API if VITE_NEWS_API_KEY is provided, otherwise returns mock data
 */
export const fetchNews = async () => {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  
  // Simulate network delay
  await delay(800);
  
  // If API key is provided, try to fetch from News API
  if (apiKey && apiKey !== 'your_api_key_here') {
    try {
      // Search for positive news keywords
      const keywords = 'breakthrough OR success OR innovation OR achievement OR positive';
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${keywords}&sortBy=publishedAt&language=en&apiKey=${apiKey}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }
      
      const data = await response.json();
      
      // Transform API data to match our format
      return data.articles.map((article, index) => ({
        id: index + 1,
        title: article.title,
        summary: article.description || 'No description available',
        source: article.source.name,
        date: article.publishedAt.split('T')[0],
        url: article.url,
        imageUrl: article.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400',
        content: article.content || article.description || 'No content available'
      }));
    } catch (error) {
      console.error('Error fetching from News API, using mock data:', error);
      // Fall back to mock data
      return mockNewsData;
    }
  }
  
  // Use mock data by default
  return mockNewsData;
};

/**
 * Get a single news article by ID
 */
export const fetchNewsById = async (id) => {
  await delay(500);
  
  // For mock data, find by ID
  const article = mockNewsData.find(item => item.id === parseInt(id));
  
  if (!article) {
    throw new Error('Article not found');
  }
  
  return article;
};
