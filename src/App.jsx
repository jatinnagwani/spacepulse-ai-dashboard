import React, { useState, useEffect, useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/UI/Header';
import ISSTracker from './components/ISS/ISSTracker';
import NewsDashboard from './components/News/NewsDashboard';
import DashboardCharts from './components/Charts/DashboardCharts';
import Chatbot from './components/Chatbot/Chatbot';
import { useISS } from './hooks/useISS';
import { useNews } from './hooks/useNews';

function App() {
  const issData = useISS();

  // News is fetched here for the charts/context; NewsDashboard fetches its own
  // view via the same hook — deduplicatedFetch in the service ensures only one
  // network request fires per category regardless of how many hooks call it.
  const { news: techNews } = useNews('technology');
  const { news: businessNews } = useNews('business');
  const { news: scienceNews } = useNews('science');

  // ─── BUG FIX: combinedNews was recreated on every render ──────────────────
  // [...techNews, ...businessNews, ...scienceNews] creates a new array reference
  // every render, which caused the contextData useEffect to re-run every render,
  // which called setContextData, which triggered another render — infinite loop.
  //
  // Fix: memoize so combinedNews only changes when the actual news arrays change.
  // ─────────────────────────────────────────────────────────────────────────
  const combinedNews = useMemo(
    () => [...techNews, ...businessNews, ...scienceNews],
    [techNews, businessNews, scienceNews]
  );

  const [contextData, setContextData] = useState({});

  useEffect(() => {
    setContextData({
      iss_current_location: issData.position
        ? `Latitude: ${issData.position.lat}, Longitude: ${issData.position.lon}`
        : 'Unknown',
      iss_speed: issData.speed ? `${issData.speed} km/h` : 'Unknown',
      astronauts_in_space: issData.astronauts.map(a => a.name).join(', '),
      latest_news_headlines: combinedNews.slice(0, 10).map(n => n.title).join(' | '),
    });
  }, [issData.position, issData.speed, issData.astronauts, combinedNews]);

  return (
    <div className="min-h-screen pb-20">
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'dark:bg-space-800 dark:text-white border dark:border-gray-700',
        }}
      />

      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Command Center</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Real-time orbital telemetry and terrestrial intelligence stream.
          </p>
        </section>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: ISS Tracker & Map */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            <ISSTracker issData={issData} />

            <DashboardCharts
              issHistory={issData.history}
              newsData={combinedNews}
            />
          </div>

          {/* Right Column: News Feed */}
          <div className="lg:col-span-5 xl:col-span-4">
            <NewsDashboard />
          </div>

        </div>
      </main>

      {/* Floating AI Assistant */}
      <Chatbot contextData={contextData} />

    </div>
  );
}

export default App;
