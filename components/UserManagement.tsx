
import React, { useState, useMemo } from 'react';
import { ArrowLeftIcon, ChevronDownIcon, EditIcon, XCircleIcon, CheckCircleIcon } from './icons';
import { MOCK_USERS, User, UserRole } from '../data/users';
import { useNotification } from '../contexts/NotificationContext';

const UserManagement: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [users, setUsers] = useState<User[]>(Object.values(MOCK_USERS));
    const { addNotification } = useNotification();
    
    const handleRoleChange = (userId: string, newRole: UserRole) => {
        setUsers(users.map(user => user.id === userId ? { ...user, role: newRole } : user));
        addNotification({ message: 'User role updated successfully.', type: 'success' });
    };

    const handleToggleActive = (userId: string) => {
        const user = users.find(u => u.id === userId);
        if (user) {
             setUsers(users.map(u => u.id === userId ? { ...u, active: !u.active } : u));
             addNotification({ message: `${user.name} has been ${!user.active ? 'activated' : 'deactivated'}.`, type: 'info' });
        }
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">User Management</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Modify user roles and status. Changes are not persisted in this demo.</p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="p-4 font-semibold">Name</th>
                                <th className="p-4 font-semibold">Email</th>
                                <th className="p-4 font-semibold">Role</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {users.map(user => (
                                <tr key={user.id} className={`${!user.active ? 'bg-gray-100 dark:bg-gray-800/50 opacity-60' : ''} hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors`}>
                                    <td className="p-4">{user.name}</td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">
                                        <div className="relative">
                                            <select 
                                                value={user.role} 
                                                onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                                                className="appearance-none bg-transparent border border-gray-300 dark:border-gray-500 rounded-md py-1 pl-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                {Object.values(UserRole).map(role => (
                                                    <option key={role} value={role}>{role}</option>
                                                ))}
                                            </select>
                                            <ChevronDownIcon className="w-4 h-4 absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.active ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}>
                                            {user.active ? 'Active' : 'Deactivated'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <button onClick={() => alert('Edit functionality is for demonstration.')} className="p-2 text-gray-500 hover:text-blue-600" title="Edit User">
                                            <EditIcon className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => handleToggleActive(user.id)} className={`p-2 ${user.active ? 'text-gray-500 hover:text-red-600' : 'text-gray-500 hover:text-green-600'}`} title={user.active ? 'Deactivate User' : 'Activate User'}>
                                            {user.active ? <XCircleIcon className="w-5 h-5"/> : <CheckCircleIcon className="w-5 h-5"/>}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default UserManagement;
