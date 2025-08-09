
import React, { useState } from 'react';
import { Property } from '../types';
import { findMatchingProperties } from '../services/geminiService';
import { LoadingSpinner } from './icons';
import { useNotification } from '../contexts/NotificationContext';

interface DreamHomeFinderProps {
  properties: Property[];
  onRecommendations: (ids: string[]) => void;
}

const DreamHomeFinder: React.FC<DreamHomeFinderProps> = ({ properties, onRecommendations }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { addNotification } = useNotification();

  const handleFindHome = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      addNotification({ message: 'Please describe your dream home.', type: 'error' });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const matchingIds = await findMatchingProperties(query, properties);
      onRecommendations(matchingIds);
      if (matchingIds.length > 0) {
        addNotification({ message: `Success! We found ${matchingIds.length} properties that could be a great fit.`, type: 'success' });
      } else {
        addNotification({ message: "We couldn't find an exact match, but please browse all our listings!", type: 'info' });
      }
    } catch (err) {
      console.error(err);
      addNotification({ message: 'Our AI assistant is having trouble right now. Please try again.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="properties" className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg -mt-16 mb-12 relative z-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-center text-gray-900 dark:text-white">Let Our AI Find Your Dream Home</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
        Describe what you're looking for. For example, "a modern 3-bedroom with a pool".
      </p>
      <form onSubmit={handleFindHome} className="flex flex-col sm:flex-row items-center gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          placeholder="I'm looking for a home with..."
          className="flex-grow w-full p-4 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="w-full sm:w-auto flex justify-center items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 transition-colors"
        >
          {isLoading ? (
            <LoadingSpinner className="w-6 h-6" />
          ) : (
            'Find My Home'
          )}
        </button>
      </form>
    </section>
  );
};

export default DreamHomeFinder;