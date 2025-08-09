
import React, { useState, useEffect } from 'react';
import UniversalHeader from '../components/UniversalHeader';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import { LoadingSpinner, CloseIcon } from '../components/icons';
import DreamHomeFinder from '../components/DreamHomeFinder';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../data/users';


const PublicSite: React.FC<{ properties: Property[], loading: boolean }> = ({ properties, loading }) => {
    const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [recommendedIds, setRecommendedIds] = useState<string[]>([]);
    const { login, user } = useAuth();
    
    useEffect(() => {
        let results = properties;
        if (searchTerm) {
            results = properties.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.address.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Keep recommended properties at the top
        results.sort((a, b) => {
            const aIsRecommended = recommendedIds.includes(a.id);
            const bIsRecommended = recommendedIds.includes(b.id);
            if (aIsRecommended && !bIsRecommended) return -1;
            if (!aIsRecommended && bIsRecommended) return 1;
            return 0;
        });

        setFilteredProperties(results);
    }, [searchTerm, properties, recommendedIds]);
    
    const handleSelectProperty = (property: Property) => {
        setSelectedProperty(property);
    };

    const handleLoginRedirect = () => {
        // Log in as customer when this is clicked
        login(UserRole.Customer);
    };

    const PropertyDetailModal: React.FC<{ property: Property; onClose: () => void; }> = ({ property, onClose }) => {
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
                            <div className="flex justify-start space-x-6 mt-4 p-4 bg-gray-100 dark:bg-gray-900/50 rounded-lg">
                                <p className="text-gray-700 dark:text-gray-300">Want to chat with an admin or sign a contract?</p>
                                <button onClick={handleLoginRedirect} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                                    Sign In to Continue
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <UniversalHeader />
            
            {/* Hero Section */}
            <section className="relative h-96 bg-cover bg-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop')" }}>
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative container mx-auto h-full flex flex-col justify-center items-center text-center p-6">
                    <h1 className="text-5xl font-extrabold tracking-tight">Find Your Next Prestige Property</h1>
                    <p className="mt-4 text-xl max-w-2xl">Discover unparalleled luxury and comfort in California's most sought-after locations.</p>
                </div>
            </section>

            <main className="container mx-auto p-6">
                
                {/* AI Dream Home Finder */}
                <DreamHomeFinder properties={properties} onRecommendations={setRecommendedIds} />

                {/* Search Bar */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-3xl font-bold mb-2">Explore Our Listings</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">Search our exclusive collection of premier properties or use the AI finder above.</p>
                    <input
                      type="text"
                      placeholder="Search by name or address..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Property Grid */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <LoadingSpinner className="w-12 h-12 text-blue-600" />
                        <p className="ml-4 text-lg">Generating Premier Listings...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map(prop => (
                                <PropertyCard key={prop.id} property={prop} onSelect={handleSelectProperty} isRecommended={recommendedIds.includes(prop.id)} />
                            ))
                        ) : (
                            <p className="col-span-full text-center text-gray-500">No properties found matching your criteria.</p>
                        )}
                    </div>
                )}
            </main>

            {selectedProperty && (
                <PropertyDetailModal 
                    property={selectedProperty} 
                    onClose={() => setSelectedProperty(null)}
                />
            )}
            
            <Footer />
        </div>
    );
};

export default PublicSite;