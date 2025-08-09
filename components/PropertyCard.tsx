
import React from 'react';
import { Property } from '../types';
import { BedIcon, BathIcon, SquareFootIcon, CheckCircleIcon, HeartIcon } from './icons';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  isRecommended?: boolean;
  isSaved?: boolean;
  onToggleSave?: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect, isRecommended = false, isSaved = false, onToggleSave }) => {
  
  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when saving
    onToggleSave?.(property.id);
  };

  return (
    <div 
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative ${isRecommended ? 'ring-4 ring-green-500' : ''}`}
      onClick={() => onSelect(property)}
    >
      <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
        {isRecommended && (
          <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <CheckCircleIcon className="w-4 h-4" />
            Recommended
          </div>
        )}
         {onToggleSave && (
           <button onClick={handleToggleSave} aria-label="Save property" className="p-2 bg-white/70 dark:bg-black/70 rounded-full backdrop-blur-sm self-end">
              <HeartIcon className={`w-6 h-6 transition-colors ${isSaved ? 'text-red-500 fill-red-500' : 'text-gray-700 dark:text-gray-300 fill-transparent'}`} />
           </button>
         )}
      </div>

      <div className="w-full h-56 overflow-hidden">
        <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" src={property.imageUrl} alt={property.name} />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 truncate">{property.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 truncate">{property.address}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-light text-blue-600 dark:text-blue-400">
            ${property.price.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-around text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex items-center space-x-2">
            <BedIcon className="w-5 h-5 text-gray-500" />
            <span>{property.bedrooms} beds</span>
          </div>
          <div className="flex items-center space-x-2">
            <BathIcon className="w-5 h-5 text-gray-500" />
            <span>{property.bathrooms} baths</span>
          </div>
          <div className="flex items-center space-x-2">
            <SquareFootIcon className="w-5 h-5 text-gray-500" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;