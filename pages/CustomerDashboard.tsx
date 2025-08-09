
import React, { useState, useEffect } from 'react';
import UniversalHeader from '../components/UniversalHeader';
import PropertyCard from '../components/PropertyCard';
import ChatWindow from '../components/ChatWindow';
import MyDocumentsModal from '../components/MyDocumentsModal';
import { Property, Broadcast } from '../types';
import { LoadingSpinner, ChatIcon, DocumentIcon, CloseIcon, MegaphoneIcon } from '../components/icons';
import { useAppData } from '../contexts/AppDataContext';

const PropertyDetailModal: React.FC<{ property: Property; onClose: () => void; onChat: () => void; onSign: () => void }> = ({ property, onClose, onChat, onSign }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
                <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{property.name}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <img className="w-full h-96 object-cover" src={property.imageUrl} alt={property.name} />
                    <div className="p-6">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">${property.price.toLocaleString()}</p>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">{property.description}</p>
                        <div className="flex justify-start space-x-6 mt-4">
                            <button onClick={onChat} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                <ChatIcon className="w-5 h-5"/>
                                <span>Chat with Admin</span>
                            </button>
                            <button onClick={onSign} className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                                <DocumentIcon className="w-5 h-5"/>
                                <span>Sign Contract</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DocusignModal: React.FC<{onClose: () => void}> = ({onClose}) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60] p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-lg w-full p-6 text-center relative">
             <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
                <CloseIcon className="w-6 h-6" />
            </button>
            <DocumentIcon className="w-12 h-12 mx-auto text-green-500 mb-4"/>
            <h2 className="text-2xl font-bold mb-4">DocuSign Integration</h2>
            <p className="text-gray-600 dark:text-gray-300">This feature would integrate with DocuSign to allow for secure, digital signing of contracts. For this demo, the functionality is represented by this modal.</p>
        </div>
    </div>
);

const LatestBroadcast: React.FC<{broadcast: Broadcast}> = ({broadcast}) => {
    if (!broadcast) return null;
    return (
        <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-lg shadow-md mb-8 flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-shrink-0"><MegaphoneIcon className="w-10 h-10 text-blue-500" /></div>
            <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Latest Announcement</h3>
                <p className="text-gray-700 dark:text-gray-300">{broadcast.text}</p>
            </div>
            {broadcast.imageUrl && (
                <div className="w-full md:w-48 h-32 flex-shrink-0">
                    <img src={broadcast.imageUrl} alt="Broadcast visual" className="w-full h-full object-cover rounded-md" />
                </div>
            )}
        </div>
    )
}

const CustomerDashboard: React.FC = () => {
  const { properties, propertiesLoading, savedProperties, toggleSaveProperty, broadcasts } = useAppData();
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDocusignModalOpen, setIsDocusignModalOpen] = useState(false);
  const [isDocumentsModalOpen, setIsDocumentsModalOpen] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  
  const latestBroadcast = broadcasts.length > 0 ? broadcasts[broadcasts.length - 1] : null;

  useEffect(() => {
    let results = showSavedOnly ? properties.filter(p => savedProperties.includes(p.id)) : properties;
    
    if (searchTerm) {
        results = results.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.address.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    setFilteredProperties(results);
  }, [searchTerm, properties, showSavedOnly, savedProperties]);
  
  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    setIsChatOpen(false);
  };
  
  const handleOpenChat = () => {
      if(selectedProperty) {
          setIsChatOpen(true);
      }
  };
  
  const handleOpenDocusign = () => {
      setIsDocusignModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <UniversalHeader />
      <main className="container mx-auto p-6">
        {latestBroadcast && <LatestBroadcast broadcast={latestBroadcast} />}

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold mb-2">Welcome to Your Dashboard</h2>
                    <p className="text-gray-600 dark:text-gray-400">Manage saved properties, documents, and communications.</p>
                </div>
                 <button 
                    onClick={() => setIsDocumentsModalOpen(true)}
                    className="flex-shrink-0 flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                    <DocumentIcon className="w-5 h-5"/>
                    <span>My Documents</span>
                </button>
            </div>
            <div className="mt-6 flex flex-col md:flex-row gap-4">
                 <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <label className="flex-shrink-0 flex items-center justify-center gap-2 p-3 rounded-md bg-gray-100 dark:bg-gray-700 cursor-pointer">
                    <input type="checkbox" checked={showSavedOnly} onChange={(e) => setShowSavedOnly(e.target.checked)} className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500" />
                    <span>Show Saved Only</span>
                </label>
            </div>
        </div>

        {propertiesLoading ? (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner className="w-12 h-12 text-blue-600" />
            <p className="ml-4 text-lg">Loading Listings...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.length > 0 ? (
              filteredProperties.map(prop => (
                <PropertyCard 
                    key={prop.id} 
                    property={prop} 
                    onSelect={handleSelectProperty} 
                    isSaved={savedProperties.includes(prop.id)}
                    onToggleSave={toggleSaveProperty}
                />
              ))
            ) : (
                <p className="col-span-full text-center text-gray-500 py-16">
                    {showSavedOnly ? "You haven't saved any properties yet." : "No properties found."}
                </p>
            )}
          </div>
        )}
      </main>

      {selectedProperty && !isChatOpen && (
          <PropertyDetailModal 
            property={selectedProperty} 
            onClose={() => setSelectedProperty(null)}
            onChat={handleOpenChat}
            onSign={handleOpenDocusign}
          />
      )}
      
      {isChatOpen && selectedProperty && (
        <ChatWindow property={selectedProperty} onClose={() => setIsChatOpen(false)} />
      )}
      
      {isDocusignModalOpen && (
        <DocusignModal onClose={() => setIsDocusignModalOpen(false)} />
      )}

      {isDocumentsModalOpen && (
        <MyDocumentsModal onClose={() => setIsDocumentsModalOpen(false)} />
      )}
    </div>
  );
};

export default CustomerDashboard;
