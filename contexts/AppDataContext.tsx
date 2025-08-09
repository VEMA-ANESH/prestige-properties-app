import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { Property, Broadcast, CalendarEvent } from '../types';
import { generateProperties } from '../services/geminiService';
import { MOCK_EVENTS } from '../data/events';
import { PropertyDocuments } from '../components/PropertyDocumentsModal';
import { useNotification } from './NotificationContext';

interface AppDataContextType {
    properties: Property[];
    propertiesLoading: boolean;
    savedProperties: string[];
    toggleSaveProperty: (propertyId: string) => void;
    broadcasts: Broadcast[];
    addBroadcast: (broadcast: Broadcast) => void;
    documentStore: Record<string, PropertyDocuments>;
    setDocumentStore: React.Dispatch<React.SetStateAction<Record<string, PropertyDocuments>>>;
    events: CalendarEvent[];
    addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [properties, setProperties] = useState<Property[]>([]);
    const [propertiesLoading, setPropertiesLoading] = useState(true);
    const [savedProperties, setSavedProperties] = useState<string[]>([]);
    const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
    const [documentStore, setDocumentStore] = useState<Record<string, PropertyDocuments>>({});
    const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
    const { addNotification } = useNotification();

    const fetchProperties = useCallback(async () => {
        setPropertiesLoading(true);
        const props = await generateProperties();
        setProperties(props);
        setPropertiesLoading(false);
    }, []);

    useEffect(() => {
        fetchProperties();
    }, [fetchProperties]);

    const toggleSaveProperty = (propertyId: string) => {
        setSavedProperties(prev => {
            if (prev.includes(propertyId)) {
                addNotification({ message: 'Property removed from saved.', type: 'info' });
                return prev.filter(id => id !== propertyId);
            } else {
                addNotification({ message: 'Property saved!', type: 'success' });
                return [...prev, propertyId];
            }
        });
    };

    const addBroadcast = (broadcast: Broadcast) => {
        setBroadcasts(prev => [...prev, broadcast]);
    };

    const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
        const newEvent = { ...event, id: Date.now().toString() };
        setEvents(prev => [...prev, newEvent]);
        addNotification({ message: `Event "${newEvent.title}" scheduled.`, type: 'success' });
    }

    return (
        <AppDataContext.Provider value={{ 
            properties, 
            propertiesLoading,
            savedProperties,
            toggleSaveProperty,
            broadcasts,
            addBroadcast,
            documentStore,
            setDocumentStore,
            events,
            addEvent
        }}>
            {children}
        </AppDataContext.Provider>
    );
};

export const useAppData = () => {
    const context = useContext(AppDataContext);
    if (context === undefined) {
        throw new Error('useAppData must be used within an AppDataProvider');
    }
    return context;
};
