import React, { useState } from 'react';
import Card from '../UI/Card';
import NewsCard from './NewsCard';
import { SkeletonCard } from '../UI/Skeleton';
import { RefreshCw, Filter } from 'lucide-react';
import { useNews } from '../../hooks/useNews';

const NewsDashboard = () => {
  const [activeTab, setActiveTab] = useState('technology');
  const { news, loading, error, refreshNews } = useNews(activeTab);

  const categories = [
    { id: 'technology', label: 'Technology' },
    { id: 'business', label: 'Business' },
    { id: 'science', label: 'Science' }
  ];

  return (
    <Card 
      title="Latest Intel"
      action={
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex bg-gray-100 dark:bg-space-900 rounded-lg p-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  activeTab === cat.id 
                    ? 'bg-white dark:bg-space-800 shadow text-accent-blue font-medium' 
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <button 
            onClick={refreshNews}
            className="p-2 bg-gray-100 hover:bg-gray-200 dark:bg-space-900 dark:hover:bg-space-700 rounded-lg transition-colors"
            aria-label="Refresh News"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      }
    >
      {error ? (
        <div className="text-center py-8">
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={refreshNews}
            className="px-4 py-2 bg-accent-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : news.length > 0 ? (
            news.slice(0, 6).map((article, index) => (
              <NewsCard key={index} article={article} />
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500">
              No news found for this category.
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default NewsDashboard;
