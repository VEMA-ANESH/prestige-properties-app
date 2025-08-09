
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeftIcon } from './icons';

interface LogEntry {
    timestamp: string;
    level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
    source: 'API' | 'DATABASE' | 'FRONTEND';
    message: string;
}

const generateRandomLog = (): LogEntry => {
    const levels: LogEntry['level'][] = ['INFO', 'INFO', 'INFO', 'WARN', 'ERROR', 'DEBUG'];
    const sources: LogEntry['source'][] = ['API', 'DATABASE', 'FRONTEND'];
    const messages = [
        'User authentication successful', 'Query executed in 25ms', 'Component rendered', 'Invalid JWT token detected',
        'Failed to connect to primary replica', 'GET /api/properties returned 200', 'User logged out',
        'Cache miss for user_session:123', 'High memory usage detected: 92%', 'POST /api/login returned 401'
    ];
    
    return {
        timestamp: new Date().toISOString(),
        level: levels[Math.floor(Math.random() * levels.length)],
        source: sources[Math.floor(Math.random() * sources.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
    };
};


const LogViewer: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [logs, setLogs] = useState<LogEntry[]>(() => Array.from({ length: 20 }, generateRandomLog));
    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setLogs(prevLogs => [...prevLogs, generateRandomLog()].slice(-100)); // Keep last 100 logs
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    const getLevelColor = (level: LogEntry['level']) => {
        switch (level) {
            case 'ERROR': return 'text-red-500 dark:text-red-400';
            case 'WARN': return 'text-yellow-500 dark:text-yellow-400';
            case 'INFO': return 'text-blue-500 dark:text-blue-400';
            case 'DEBUG': return 'text-gray-500 dark:text-gray-400';
        }
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">System Log Viewer</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">A real-time stream of application logs.</p>
                </div>

                <div ref={logContainerRef} className="bg-black text-white font-mono text-sm rounded-lg shadow-inner h-[60vh] overflow-y-scroll p-4">
                    {logs.map((log, index) => (
                        <div key={index} className="flex">
                            <span className="text-gray-500 mr-4">{log.timestamp}</span>
                            <span className={`w-20 mr-4 font-bold ${getLevelColor(log.level)}`}>[{log.level}]</span>
                            <span className="w-28 mr-4 text-cyan-400">[{log.source}]</span>
                            <span>{log.message}</span>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default LogViewer;
