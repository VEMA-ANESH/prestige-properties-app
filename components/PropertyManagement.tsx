
import React, { useState } from 'react';
import { Property } from '../types';
import { LoadingSpinner, ArrowLeftIcon, DocumentIcon } from './icons';
import PropertyDocumentsModal, { PropertyDocuments } from './PropertyDocumentsModal';
import { useAppData } from '../contexts/AppDataContext';

interface PropertyManagementProps {
    onBack: () => void;
}

const PropertyManagement: React.FC<PropertyManagementProps> = ({ onBack }) => {
    const { properties, propertiesLoading, documentStore, setDocumentStore } = useAppData();
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    
    const handleOpenDocuments = (property: Property) => {
        setSelectedProperty(property);
    };

    const handleCloseDocuments = () => {
        setSelectedProperty(null);
    };

    const handleUpdateDocuments = (propertyId: string, newDocuments: PropertyDocuments) => {
        setDocumentStore(prev => ({ ...prev, [propertyId]: newDocuments }));
    };

    return (
        <div className="min-h-screen">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">Property Management</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">View properties and manage their associated documents.</p>
                </div>

                {propertiesLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <LoadingSpinner className="w-12 h-12 text-blue-600" />
                        <p className="ml-4 text-lg">Loading Properties...</p>
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            {properties.length > 0 ? (
                                properties.map(prop => (
                                    <li key={prop.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <div>
                                            <p className="font-semibold text-lg text-gray-900 dark:text-white">{prop.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{prop.address}</p>
                                        </div>
                                        <button onClick={() => handleOpenDocuments(prop)} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                            <DocumentIcon className="w-5 h-5"/>
                                            <span>Manage Documents</span>
                                        </button>
                                    </li>
                                ))
                            ) : (
                                <p className="text-center p-8 text-gray-500">No properties available.</p>
                            )}
                        </ul>
                    </div>
                )}
            </main>
            {selectedProperty && (
                <PropertyDocumentsModal
                    property={selectedProperty}
                    documents={documentStore[selectedProperty.id] || { agreements: [], bonds: [] }}
                    onUpdate={(newDocs) => handleUpdateDocuments(selectedProperty.id, newDocs)}
                    onClose={handleCloseDocuments}
                />
            )}
        </div>
    );
};

export default PropertyManagement;
