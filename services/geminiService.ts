
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Property } from '../types';

// IMPORTANT: Do not expose the API key in the frontend in a real application.
// This is for demonstration purposes only. In a real app, this logic would
// be on a secure backend server.
const API_KEY = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (!API_KEY) {
  console.error("API_KEY environment variable not set. Gemini features will be disabled.");
} else {
    ai = new GoogleGenAI({ apiKey: API_KEY });
}


const propertySchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "A unique ID for the property, e.g., 'prop-123'" },
    name: { type: Type.STRING, description: "A catchy name for the property, e.g., 'The Sunset Villa'" },
    address: { type: Type.STRING, description: "The full street address." },
    price: { type: Type.NUMBER, description: "The listing price in USD." },
    bedrooms: { type: Type.INTEGER, description: "Number of bedrooms." },
    bathrooms: { type: Type.INTEGER, description: "Number of bathrooms." },
    sqft: { type: Type.INTEGER, description: "Total square footage." },
    description: { type: Type.STRING, description: "A compelling, brief description of the property." },
    imageUrl: { type: Type.STRING, description: "A placeholder image URL from picsum.photos, e.g., 'https://picsum.photos/800/600'" },
  },
  required: ["id", "name", "address", "price", "bedrooms", "bathrooms", "sqft", "description", "imageUrl"],
};

export const generateProperties = async (): Promise<Property[]> => {
  if (!ai) return [];
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 12 fictional premier real estate properties in California. Provide unique IDs for each.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: propertySchema,
        },
      },
    });

    const jsonText = response.text.trim();
    const properties = JSON.parse(jsonText);
    return properties as Property[];
  } catch (error) {
    console.error("Error generating properties:", error);
    // You could return some static fallback data here
    return [];
  }
};


export const getAdminChatReply = async (userMessage: string, propertyName: string): Promise<string> => {
  if (!ai) return "Sorry, the chat service is currently unavailable.";
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a helpful and friendly real estate admin for 'Prestige Properties'. A customer is asking about the property "${propertyName}". Their message is: "${userMessage}". Provide a brief, professional, and encouraging response. Keep it to 2-3 sentences.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating chat reply:", error);
    return "I'm having a little trouble connecting right now. Please try again in a moment.";
  }
};

export const findMatchingProperties = async (userQuery: string, properties: Property[]): Promise<string[]> => {
  if (!ai) return [];
  try {
    const propertyInfoForPrompt = properties.map(p => 
      `ID: ${p.id}, Name: ${p.name}, Description: ${p.description}, Features: ${p.bedrooms} bed, ${p.bathrooms} bath, ${p.sqft} sqft, Price: $${p.price.toLocaleString()}`
    ).join('\n');

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `From the following list of properties, find the top 3 that best match the user's request. Only return the IDs of the matching properties.
      
      User Request: "${userQuery}"

      Available Properties:
      ${propertyInfoForPrompt}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matching_ids: {
              type: Type.ARRAY,
              description: "An array of property ID strings that best match the user's request.",
              items: { type: Type.STRING }
            }
          }
        }
      }
    });
    
    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result.matching_ids || [];

  } catch (error) {
    console.error("Error finding matching properties:", error);
    return [];
  }
};