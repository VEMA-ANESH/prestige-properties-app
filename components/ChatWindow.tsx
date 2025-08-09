
import React, { useState, useRef, useEffect } from 'react';
import { Message, Property } from '../types';
import { getAdminChatReply } from '../services/geminiService';
import { SendIcon, LoadingSpinner, CloseIcon } from './icons';

interface ChatWindowProps {
  property: Property;
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ property, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: `Hello! How can I help you with ${property.name}?`, sender: 'admin', timestamp: Date.now() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: String(Date.now()),
      text: inputValue,
      sender: 'user',
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    const adminReplyText = await getAdminChatReply(userMessage.text, property.name);
    
    const adminMessage: Message = {
      id: String(Date.now() + 1),
      text: adminReplyText,
      sender: 'admin',
      timestamp: Date.now() + 1,
    };
    setMessages(prev => [...prev, adminMessage]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[500px] bg-white dark:bg-gray-800 rounded-lg shadow-2xl flex flex-col z-50">
      <header className="p-4 bg-blue-600 text-white rounded-t-lg flex justify-between items-center">
        <div>
            <h3 className="font-bold text-lg">Chat with Admin</h3>
            <p className="text-sm opacity-90">Regarding: {property.name}</p>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-blue-700">
            <CloseIcon className="w-6 h-6"/>
        </button>
      </header>

      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex my-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`rounded-lg px-4 py-2 max-w-xs ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="rounded-lg px-4 py-2 max-w-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 flex items-center space-x-2">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-300"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="p-4 border-t dark:border-gray-700 flex items-center">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isTyping}
        />
        <button type="submit" disabled={isTyping || !inputValue.trim()} className="ml-3 p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
            {isTyping ? <LoadingSpinner className="w-5 h-5"/> : <SendIcon className="w-5 h-5"/>}
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;