
import React from 'react';
import { BuildingIcon } from './icons';

const HeaderPublic: React.FC = () => {
  const handleSignIn = () => {
    // In a real app with a router, you would use history.push('/login')
    // or a <Link> component.
    window.location.href = '/login';
  };

  return (
    <header className="bg-white/80 dark:bg-gray-800/80 shadow-md sticky top-0 z-40 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-3">
          <BuildingIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Prestige Properties</h1>
        </a>
        <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-6">
                <a href="#properties" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Properties</a>
                <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">About</a>
                <a href="#contact" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Contact</a>
            </nav>
          <button
            onClick={handleSignIn}
            className="px-5 py-2 rounded-md font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            aria-label="Sign In"
          >
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderPublic;
