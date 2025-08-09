import { CalendarEvent } from '../types';

const today = new Date();
const getDay = (dayOffset: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + dayOffset);

export const MOCK_EVENTS: CalendarEvent[] = [
    {
        id: 'evt1',
        title: 'Open House',
        propertyId: 'prop-1',
        propertyName: 'The Sunset Villa',
        start: getDay(2),
        end: getDay(2)
    },
    {
        id: 'evt2',
        title: 'Client Viewing',
        propertyId: 'prop-3',
        propertyName: 'Downtown Loft',
        start: getDay(5),
        end: getDay(5)
    },
     {
        id: 'evt3',
        title: 'Photoshoot',
        propertyId: 'prop-2',
        propertyName: 'Malibu Beach House',
        start: getDay(-3),
        end: getDay(-3)
    },
];
