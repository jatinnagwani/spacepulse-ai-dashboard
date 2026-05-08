# SpacePulse AI Dashboard

A complete production-ready React + Vite dashboard web application featuring real-time ISS tracking, news updates, and an integrated AI chatbot using the Hugging Face Inference API.

## Features

- **Live ISS Tracking**: Real-time position tracking, trajectory map, and calculated speed (via Haversine formula) updated every 15 seconds.
- **News Dashboard**: Displays the latest news from Tech, Business, and Science categories with LocalStorage caching.
- **AI Chatbot**: A floating assistant that answers questions using strictly the data available on the dashboard (zero external internet knowledge), powered by `mistralai/Mistral-7B-Instruct-v0.2`.
- **Charts & Visualizations**: Interactive Recharts for ISS speed history and News Source distributions.
- **Modern UI/UX**: Built with Tailwind CSS featuring dark/light mode, responsive design, glassmorphism cards, and skeleton loaders.

## Prerequisites

- Node.js (v18+)
- API Keys:
  - [NewsAPI Key](https://newsapi.org/)
  - [Hugging Face Token](https://huggingface.co/settings/tokens)

## Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd space-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Copy the example environment file and fill in your keys:
   ```bash
   cp .env.example .env
   ```
   Add your keys to the `.env` file:
   ```env
   VITE_NEWS_API_KEY=your_newsapi_key
   VITE_AI_TOKEN=your_huggingface_token
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## Deployment Steps (Vercel)

This application is ready for deployment on platforms like Vercel or Netlify.
**Important**: The free tier of NewsAPI restricts access to `localhost`. If deploying to a public domain, NewsAPI might return errors unless you use a paid plan or swap the API service.

1. Push your code to GitHub.
2. Import the project into Vercel.
3. Configure Environment Variables in Vercel settings (`VITE_NEWS_API_KEY` and `VITE_AI_TOKEN`).
4. Deploy!

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Leaflet
- Recharts
- Axios
- Framer Motion (Optional Animations)
- Lucide React (Icons)
