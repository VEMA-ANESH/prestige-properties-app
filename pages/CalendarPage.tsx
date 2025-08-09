
import React, { useState } from 'react';
import { ArrowLeftIcon, ChevronDownIcon } from '../components/icons';
import { useAppData } from '../contexts/AppDataContext';
import { CalendarEvent, Property } from '../types';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { properties, events, addEvent } = useAppData();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isAddingEvent, setIsAddingEvent] = useState(false);
    
    // New Event Form State
    const [newEventTitle, setNewEventTitle] = useState('');
    const [newEventPropertyId, setNewEventPropertyId] = useState<string>(properties[0]?.id || '');
    const [newEventDate, setNewEventDate] = useState(new Date().toISOString().split('T')[0]);

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(startOfMonth);
    startDate.setDate(startDate.getDate() - startOfMonth.getDay());
    const endDate = new Date(endOfMonth);
    if (endOfMonth.getDay() !== 6) {
        endDate.setDate(endDate.getDate() + (6 - endOfMonth.getDay()));
    }

    const calendarDays = [];
    let day = new Date(startDate);
    while (day <= endDate) {
        calendarDays.push(new Date(day));
        day.setDate(day.getDate() + 1);
    }
    
    const eventsByDate: { [key: string]: CalendarEvent[] } = events.reduce((acc, event) => {
        const dateKey = event.start.toISOString().split('T')[0];
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(event);
        return acc;
    }, {} as { [key: string]: CalendarEvent[] });

    const handleAddEvent = (e: React.FormEvent) => {
        e.preventDefault();
        const property = properties.find(p => p.id === newEventPropertyId);
        if (!newEventTitle || !property) return;
        
        const eventDate = new Date(newEventDate);
        // Adjust for timezone offset
        const timezoneOffset = eventDate.getTimezoneOffset() * 60000;
        const adjustedDate = new Date(eventDate.getTime() + timezoneOffset);

        addEvent({
            title: newEventTitle,
            propertyId: newEventPropertyId,
            propertyName: property.name,
            start: adjustedDate,
            end: adjustedDate
        });

        // Reset form
        setIsAddingEvent(false);
        setNewEventTitle('');
        setNewEventPropertyId(properties[0]?.id || '');
        setNewEventDate(new Date().toISOString().split('T')[0]);
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">Calendar Management</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Schedule and view property-related events.</p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    {/* Calendar Header */}
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>&lt;</button>
                        <h3 className="text-xl font-bold">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                        <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>&gt;</button>
                         <button onClick={() => setIsAddingEvent(!isAddingEvent)} className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">
                           {isAddingEvent ? 'Cancel' : 'Add Event'}
                        </button>
                    </div>

                    {/* Add Event Form */}
                    {isAddingEvent && (
                        <form onSubmit={handleAddEvent} className="p-4 mb-4 bg-gray-50 dark:bg-gray-700 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div>
                                <label htmlFor="event-title" className="block text-sm font-medium">Title</label>
                                <input id="event-title" type="text" value={newEventTitle} onChange={e => setNewEventTitle(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md"/>
                            </div>
                             <div>
                                <label htmlFor="event-property" className="block text-sm font-medium">Property</label>
                                <select id="event-property" value={newEventPropertyId} onChange={e => setNewEventPropertyId(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md">
                                    {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>
                             <div>
                                <label htmlFor="event-date" className="block text-sm font-medium">Date</label>
                                <input id="event-date" type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md"/>
                            </div>
                            <div className="md:col-span-3 text-right">
                                <button type="submit" className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700">Save Event</button>
                            </div>
                        </form>
                    )}

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1">
                        {daysOfWeek.map(day => <div key={day} className="text-center font-bold text-gray-600 dark:text-gray-400 p-2">{day}</div>)}
                        {calendarDays.map((day, index) => {
                            const dateKey = day.toISOString().split('T')[0];
                            const dayEvents = eventsByDate[dateKey] || [];
                            const isCurrentMonth = day.getMonth() === currentDate.getMonth();
                            const isToday = day.toDateString() === new Date().toDateString();

                            return (
                                <div key={index} className={`border border-gray-200 dark:border-gray-700 h-36 p-2 overflow-y-auto ${isCurrentMonth ? 'bg-white dark:bg-gray-800' : 'bg-gray-100 dark:bg-gray-900/50'}`}>
                                    <div className={`text-right ${isToday ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold ml-auto' : ''}`}>
                                        {day.getDate()}
                                    </div>
                                    <div className="space-y-1 mt-1">
                                        {dayEvents.map(event => (
                                            <div key={event.id} className="bg-blue-100 dark:bg-blue-900/70 p-1 rounded-md text-xs text-blue-800 dark:text-blue-200">
                                                <p className="font-bold truncate">{event.title}</p>
                                                <p className="truncate">{event.propertyName}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CalendarPage;
