
import React from 'react';
import { WrenchIcon, LogoutIcon } from '../components/icons';

interface ErrorPageProps {
    code: string;
    title: string;
    message: string;
    onLogout?: () => void;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ code, title, message, onLogout }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-center px-4">
            <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
                <WrenchIcon className="w-20 h-20 text-blue-500 mx-auto" />
                <p className="text-8xl font-extrabold text-blue-600 dark:text-blue-400">{code}</p>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{title}</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">{message}</p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="/"
                        className="w-full sm:w-auto px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Go back home
                    </a>
                    {onLogout && (
                         <button
                            onClick={onLogout}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-blue-100 hover:bg-blue-200 dark:text-blue-300 dark:bg-blue-900/50 dark:hover:bg-blue-900"
                        >
                            <LogoutIcon className="w-5 h-5"/>
                            Sign out
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;
