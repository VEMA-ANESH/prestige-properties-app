
export interface Property {
  id: string;
  name: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  description: string;
  imageUrl: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'admin';
  timestamp: number;
}

export interface Broadcast {
  id: string;
  text: string;
  timestamp: number;
  imageUrl?: string;
}

export interface CalendarEvent {
  id:string;
  title: string;
  propertyId: string;
  propertyName: string;
  start: Date;
  end: Date;
}