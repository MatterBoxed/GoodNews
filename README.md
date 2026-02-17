# GoodNews 🌟

A web app that curates and displays positive, constructive news articles to help users avoid doomscrolling.

## Features

- 📰 Browse positive news articles in a clean, modern interface
- 🔍 View detailed article information
- ⚡ Fast and responsive React + Vite application
- 🎨 Beautiful gradient UI design
- 📱 Mobile-friendly responsive layout
- 🔄 Loading and error states
- 🌐 Support for News API integration (optional)
- 📦 Mock data fallback for immediate use

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Styling with modern CSS features

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MatterBoxed/GoodNews.git
cd GoodNews
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure News API:
   - Copy `.env.example` to `.env`
   - Get a free API key from [News API](https://newsapi.org/)
   - Add your API key to `.env`:
   ```
   VITE_NEWS_API_KEY=your_api_key_here
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to the URL shown in the terminal (typically http://localhost:5173)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
GoodNews/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── NewsCard.jsx
│   │   ├── NewsList.jsx
│   │   ├── NewsDetail.jsx
│   │   ├── Loading.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   └── Article.jsx
│   ├── services/          # API and data services
│   │   └── newsService.js
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── .env.example           # Environment variable template
├── index.html             # HTML entry point
├── vite.config.js         # Vite configuration
└── package.json           # Project dependencies
```

## How It Works

1. The app fetches positive news articles from either:
   - News API (if configured with an API key)
   - Mock data (default fallback)

2. Articles are displayed in a responsive grid layout

3. Click any article card to view full details

4. Use the "Back to News" link to return to the main feed

## Environment Variables

The app uses Vite's environment variable system. All variables must be prefixed with `VITE_`:

- `VITE_NEWS_API_KEY` - Your News API key (optional)

## Future Enhancements

Potential features for future versions:
- Filter articles by category
- Search functionality
- Save favorite articles
- Share articles on social media
- Dark mode toggle
- Pagination for large article lists

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Mock data images from [Unsplash](https://unsplash.com)
- News API for providing access to news articles
