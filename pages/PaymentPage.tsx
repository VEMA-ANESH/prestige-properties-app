
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BuildingIcon, LoadingSpinner } from '../components/icons';

const PaymentPage: React.FC = () => {
  const { user, completePayment, loading, logout } = useAuth();

  const handlePayment = () => {
    completePayment();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center space-y-6">
        <BuildingIcon className="w-16 h-16 text-blue-600 dark:text-blue-400 mx-auto" />
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          Activate Your Account
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Welcome, {user?.name}! To access our exclusive property listings, please complete your one-time registration fee.
        </p>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
          <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">One-Time Membership Fee</p>
          <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mt-2">$99.00</p>
        </div>
        <div>
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 border border-transparent text-lg font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400 transition-colors"
          >
            {loading ? <LoadingSpinner className="w-6 h-6" /> : 'Complete Secure Payment'}
          </button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-500">
          This is a simulated payment for demonstration purposes.
        </p>
         <button
            onClick={logout}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
            Or log out and try another role
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;