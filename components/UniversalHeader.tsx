
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../data/users';
import { BuildingIcon, UserIcon, ChevronDownIcon } from './icons';

const UniversalHeader: React.FC = () => {
  const { user, login, logout } = useAuth();
  const allRoles = Object.values(UserRole);

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'logout') {
      logout();
    } else {
      login(value as UserRole);
    }
  };

  const currentSelection = user ? user.role : 'logout';

  return (
    <header className="bg-white/90 dark:bg-gray-800/90 shadow-md sticky top-0 z-40 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <BuildingIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Prestige Properties</h1>
        </div>
        <div className="flex items-center space-x-4">
            <label htmlFor="role-switcher" className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">View as:</label>
            <div className="relative">
                <select
                  id="role-switcher"
                  aria-label="Switch user role"
                  value={currentSelection}
                  onChange={handleRoleChange}
                  className="appearance-none w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 py-2 pl-3 pr-8 rounded-md leading-tight focus:outline-none focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500"
                >
                  <option value="logout">Public (Signed Out)</option>
                  {allRoles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                    <ChevronDownIcon className="w-4 h-4" />
                </div>
            </div>
            {user && (
                <div className="hidden sm:flex items-center space-x-2">
                    <UserIcon className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{user.name}</span>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default UniversalHeader;
