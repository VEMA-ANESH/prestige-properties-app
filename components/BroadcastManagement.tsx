
import React, { useState } from 'react';
import { ArrowLeftIcon, SendIcon, LoadingSpinner } from './icons';
import { useNotification } from '../contexts/NotificationContext';
import { useAppData } from '../contexts/AppDataContext';


const BroadcastManagement: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [message, setMessage] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isSending, setIsSending] = useState(false);
    const { addNotification } = useNotification();
    const { addBroadcast } = useAppData();

    const handleSendBroadcast = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setIsSending(true);
        // Simulate API call
        setTimeout(() => {
            addBroadcast({
                id: Date.now().toString(),
                text: message,
                timestamp: Date.now(),
                imageUrl: imageUrl.trim() || undefined
            });

            setIsSending(false);
            addNotification({ message: 'Broadcast sent successfully to all customers.', type: 'success' });
            setMessage('');
            setImageUrl('');
        }, 1000);
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">Broadcast Management</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Compose and send a message with an optional image to all customers.</p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <form onSubmit={handleSendBroadcast}>
                        <div className="mb-4">
                            <label htmlFor="broadcast-message" className="block text-lg font-semibold mb-2">Message</label>
                            <textarea
                                id="broadcast-message"
                                rows={8}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your announcement here..."
                                className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                         <div className="mb-4">
                            <label htmlFor="broadcast-image" className="block text-lg font-semibold mb-2">Image URL (Optional)</label>
                            <input
                                id="broadcast-image"
                                type="text"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://example.com/image.png"
                                className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mt-6 flex justify-end items-center gap-4">
                            <button 
                                type="submit"
                                disabled={!message.trim() || isSending}
                                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
                            >
                                {isSending ? <LoadingSpinner className="w-5 h-5" /> : <SendIcon className="w-5 h-5"/>}
                                {isSending ? 'Sending...' : 'Send Broadcast'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default BroadcastManagement;
