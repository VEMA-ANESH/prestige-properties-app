
import React, { useState, useEffect } from 'react';
import UniversalHeader from '../components/UniversalHeader';
import { ServerIcon, WrenchIcon, TrashIcon, GlobeIcon, ShieldCheckIcon, ShieldAlertIcon, UsersIcon, ChartBarIcon } from '../components/icons';
import LogViewer from '../components/LogViewer';
import UserManagement from '../components/UserManagement';
import PerformanceMetrics from '../components/PerformanceMetrics';
import { useNotification } from '../contexts/NotificationContext';
import { useSite } from '../contexts/SiteContext';

type SystemService = 'API' | 'Database' | 'Frontend Application';
type ServiceStatus = 'Operational' | 'Outage';

const ITAdminDashboard: React.FC = () => {
    const [view, setView] = useState<'dashboard' | 'logs' | 'users'>('dashboard');
    const { maintenanceMode, setMaintenanceMode } = useSite();
    const [systemStatus, setSystemStatus] = useState<Record<SystemService, ServiceStatus>>({
        'API': 'Operational',
        'Database': 'Operational',
        'Frontend Application': 'Operational'
    });
    const [cacheStatus, setCacheStatus] = useState<'idle' | 'clearing' | 'cleared'>('idle');
    const { addNotification } = useNotification();

    useEffect(() => {
        // Randomly degrade a service to simulate a real-world scenario
        const interval = setInterval(() => {
            if (Math.random() < 0.1) {
                const services = Object.keys(systemStatus) as SystemService[];
                const randomService = services[Math.floor(Math.random() * services.length)];
                setSystemStatus(prev => ({...prev, [randomService]: 'Outage' }));
                
                setTimeout(() => {
                     setSystemStatus(prev => ({...prev, [randomService]: 'Operational' }));
                }, 15000);
            }
        }, 20000);
        return () => clearInterval(interval);
    }, [systemStatus]);

    const handleToggleMaintenance = () => {
        const enteringMaintenance = !maintenanceMode;
        if (enteringMaintenance) {
            setMaintenanceMode(true);
            addNotification({ message: 'Maintenance mode has been enabled.', type: 'info' });
        } else {
            setMaintenanceMode(false);
            addNotification({ message: 'Maintenance mode has been disabled.', type: 'success' });
        }
    };
    
    const handleClearCache = () => {
        setCacheStatus('clearing');
        addNotification({ message: 'Clearing system caches...', type: 'info' });
        setTimeout(() => {
            setCacheStatus('cleared');
            addNotification({ message: 'Caches cleared successfully!', type: 'success' });
            setTimeout(() => setCacheStatus('idle'), 2000);
        }, 1500);
    };
    
    const renderContent = () => {
        switch (view) {
            case 'logs':
                return <LogViewer onBack={() => setView('dashboard')} />;
            case 'users':
                return <UserManagement onBack={() => setView('dashboard')} />;
            default:
                return <DashboardHome />;
        }
    };

    const DashboardHome: React.FC = () => (
         <main className="container mx-auto p-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-3xl font-bold mb-2">IT Administrator Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400">Monitor system health and perform maintenance tasks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <ITAdminCard icon={<ServerIcon className="w-8 h-8 text-blue-600"/>} title="System Status" description="Live overview of critical services.">
                    <div className="space-y-2 text-left text-sm">
                        {Object.entries(systemStatus).map(([service, status]) => (
                            <div key={service} className="flex justify-between items-center">
                                <span>{service}</span>
                                <span className={`font-bold ${status === 'Operational' ? 'text-green-500' : 'text-red-500 animate-pulse'}`}>
                                    {status === 'Operational' ? <ShieldCheckIcon className="w-5 h-5 inline-block mr-1"/> : <ShieldAlertIcon className="w-5 h-5 inline-block mr-1"/>}
                                    {status}
                                </span>
                            </div>
                        ))}
                    </div>
                </ITAdminCard>
                <ITAdminCard icon={<WrenchIcon className="w-8 h-8 text-blue-600"/>} title="Maintenance Mode" description="Take the site offline for maintenance.">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={maintenanceMode} onChange={handleToggleMaintenance} className="sr-only peer" />
                        <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-red-600"></div>
                        <span className="ml-3 font-medium text-gray-900 dark:text-gray-300">{maintenanceMode ? 'Enabled' : 'Disabled'}</span>
                    </label>
                </ITAdminCard>
                <ITAdminCard icon={<TrashIcon className="w-8 h-8 text-blue-600"/>} title="Cache Management" description="Clear CDN and server-side caches.">
                     <button onClick={handleClearCache} disabled={cacheStatus === 'clearing'} className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-wait">
                        {cacheStatus === 'idle' && 'Clear Caches'}
                        {cacheStatus === 'clearing' && 'Clearing...'}
                        {cacheStatus === 'cleared' && 'Cache Cleared!'}
                    </button>
                </ITAdminCard>
                <ITAdminCard 
                    icon={<UsersIcon className="w-8 h-8 text-blue-600"/>} 
                    title="User Management" 
                    description="Manage user roles and access."
                    onClick={() => setView('users')}
                />
                <ITAdminCard 
                    icon={<GlobeIcon className="w-8 h-8 text-blue-600"/>} 
                    title="View System Logs" 
                    description="Inspect application and server logs."
                    onClick={() => setView('logs')}
                />
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                 <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <ChartBarIcon className="w-6 h-6" />
                    Live Performance Metrics
                 </h3>
                <PerformanceMetrics />
            </div>

        </main>
    );

    const ITAdminCard: React.FC<{ icon: React.ReactNode, title: string, description: string, onClick?: () => void, children?: React.ReactNode }> = ({ icon, title, description, onClick, children }) => (
        <div onClick={onClick} className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 ${onClick ? 'cursor-pointer' : ''}`}>
            <div className="p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 flex-grow">{description}</p>
            {children && <div className="mt-4 w-full">{children}</div>}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <UniversalHeader />
            {renderContent()}
        </div>
    );
};

export default ITAdminDashboard;
