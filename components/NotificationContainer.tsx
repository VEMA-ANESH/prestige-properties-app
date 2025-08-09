import React from 'react';
import { useNotification, Notification } from '../contexts/NotificationContext';
import { CheckCircleIcon, XCircleIcon, InfoIcon, LoadingSpinner, CloseIcon } from './icons';

const icons = {
  success: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
  error: <XCircleIcon className="w-6 h-6 text-red-500" />,
  info: <InfoIcon className="w-6 h-6 text-blue-500" />,
  loading: <LoadingSpinner className="w-6 h-6 text-blue-500" />,
};

const toastColors = {
  success: 'bg-green-50 dark:bg-green-800/50 border-green-500 dark:border-green-600',
  error: 'bg-red-50 dark:bg-red-800/50 border-red-500 dark:border-red-600',
  info: 'bg-blue-50 dark:bg-blue-800/50 border-blue-500 dark:border-blue-600',
  loading: 'bg-gray-100 dark:bg-gray-700/50 border-gray-500 dark:border-gray-600',
};

const NotificationToast: React.FC<{ notification: Notification; onDismiss: (id: string) => void; }> = ({ notification, onDismiss }) => {
  return (
    <div
      role="alert"
      className={`relative w-full max-w-sm p-4 pr-8 mb-4 overflow-hidden rounded-lg shadow-2xl bg-white dark:bg-gray-800 border-l-4 ${toastColors[notification.type]}`}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0">{icons[notification.type]}</div>
        <div className="ml-3 w-0 flex-1 pt-0.5">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {notification.message}
          </p>
        </div>
        <div className="ml-4 flex flex-shrink-0">
          <button
            onClick={() => onDismiss(notification.id)}
            className="inline-flex rounded-md bg-transparent text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            <span className="sr-only">Close</span>
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div
      aria-live="assertive"
      className="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-[100]"
    >
      <div className="w-full flex flex-col items-center space-y-4 sm:items-end">
        {notifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onDismiss={removeNotification}
          />
        ))}
      </div>
    </div>
  );
};

export default NotificationContainer;
