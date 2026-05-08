import React from 'react';
import { format } from 'date-fns';
import { ExternalLink } from 'lucide-react';

const NewsCard = ({ article }) => {
  const formattedDate = article.publishedAt 
    ? format(new Date(article.publishedAt), 'MMM dd, yyyy') 
    : 'Recent';

  return (
    <div className="group bg-white dark:bg-space-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      {article.urlToImage && (
        <div className="h-48 overflow-hidden relative">
          <img 
            src={article.urlToImage} 
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded">
            {article.source.name}
          </div>
        </div>
      )}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-2">
          <span>{formattedDate}</span>
          <span className="truncate max-w-[120px]">{article.author || 'Unknown'}</span>
        </div>
        <h4 className="font-semibold text-lg mb-2 line-clamp-2 leading-tight group-hover:text-accent-blue transition-colors">
          {article.title}
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4 flex-grow">
          {article.description}
        </p>
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-medium text-accent-blue hover:text-accent-purple transition-colors mt-auto"
        >
          Read Full Article <ExternalLink className="w-4 h-4 ml-1" />
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
