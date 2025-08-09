
import React, { useState } from 'react';
import UniversalHeader from '../components/UniversalHeader';
import { BuildingIcon, ChatIcon, WorkflowIcon, MegaphoneIcon, CalendarIcon } from '../components/icons';
import PropertyManagement from '../components/PropertyManagement';
import LiveChatManagement from '../components/LiveChatManagement';
import BroadcastManagement from '../components/BroadcastManagement';
import TaskWorkflowPage from './TaskWorkflowPage';
import CalendarPage from './CalendarPage';
import { useAppData } from '../contexts/AppDataContext';


const AdminDashboard: React.FC = () => {
    const [currentView, setCurrentView] = useState<'dashboard' | 'properties' | 'live-chats' | 'broadcasts' | 'workflow' | 'calendar'>('dashboard');
    
    const renderContent = () => {
        switch (currentView) {
            case 'properties':
                return <PropertyManagement onBack={() => setCurrentView('dashboard')} />;
            case 'live-chats':
                return <LiveChatManagement onBack={() => setCurrentView('dashboard')} />;
            case 'broadcasts':
                return <BroadcastManagement onBack={() => setCurrentView('dashboard')} />;
            case 'workflow':
                return <TaskWorkflowPage onBack={() => setCurrentView('dashboard')} />;
            case 'calendar':
                return <CalendarPage onBack={() => setCurrentView('dashboard')} />;
            default:
                return <DashboardHome />;
        }
    };

    const DashboardHome: React.FC = () => (
        <main className="container mx-auto p-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-3xl font-bold mb-2">Administrator Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400">Manage properties, users, and workflows.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <AdminCard 
                    icon={<BuildingIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />} 
                    title="Properties" 
                    description="Manage listings and documents." 
                    onClick={() => setCurrentView('properties')}
                />
                <AdminCard 
                    icon={<MegaphoneIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />} 
                    title="Broadcasts" 
                    description="Send updates to all customers."
                    onClick={() => setCurrentView('broadcasts')}
                />
                <AdminCard
                     icon={<ChatIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />} 
                     title="Live Chats" 
                     description="Respond to customer inquiries." 
                     onClick={() => setCurrentView('live-chats')}
                />
                <AdminCard 
                    icon={<WorkflowIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />} 
                    title="Task Workflow" 
                    description="Manage internal team tasks."
                    onClick={() => setCurrentView('workflow')}
                />
                <AdminCard 
                    icon={<CalendarIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />} 
                    title="Calendar" 
                    description="Schedule viewings and events."
                    onClick={() => setCurrentView('calendar')}
                />
            </div>
        </main>
    );

    const AdminCard: React.FC<{ icon: React.ReactNode, title: string, description: string, onClick?: () => void }> = ({ icon, title, description, onClick }) => (
        <div onClick={onClick} className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 h-full ${onClick ? 'cursor-pointer' : ''}`}>
            <div className="p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <UniversalHeader />
            {renderContent()}
        </div>
    );
};

export default AdminDashboard;
