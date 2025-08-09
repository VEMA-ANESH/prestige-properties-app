
import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftIcon, LoadingSpinner, SendIcon, UserIcon, ChatIcon } from './icons';
import { Message } from '../types';

interface ChatSession {
    id: string;
    customerName: string;
    propertyName: string;
    messages: Message[];
    lastMessagePreview: string;
}

const initialChats: ChatSession[] = [
    {
        id: 'chat1',
        customerName: 'John Doe',
        propertyName: 'The Sunset Villa',
        messages: [
            { id: 'msg1', text: 'Hello! I am interested in this property. Can you tell me more about the neighborhood?', sender: 'user', timestamp: Date.now() - 100000 },
        ],
        lastMessagePreview: 'Hello! I am interested in this property...',
    },
    {
        id: 'chat2',
        customerName: 'Jane Smith',
        propertyName: 'Malibu Beach House',
        messages: [
            { id: 'msg2', text: 'What is the policy on pets?', sender: 'user', timestamp: Date.now() - 200000 },
            { id: 'msg3', text: 'We allow small pets with an additional deposit.', sender: 'admin', timestamp: Date.now() - 150000 },
        ],
        lastMessagePreview: 'We allow small pets with an additional...',
    },
    {
        id: 'chat3',
        customerName: 'Sam Wilson',
        propertyName: 'Downtown Loft',
        messages: [
            { id: 'msg4', text: 'Is parking included?', sender: 'user', timestamp: Date.now() - 300000 },
        ],
        lastMessagePreview: 'Is parking included?',
    }
];

const LiveChatManagement: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [chats, setChats] = useState<ChatSession[]>(initialChats);
    const [selectedChatId, setSelectedChatId] = useState<string | null>(initialChats[0]?.id || null);
    const [inputValue, setInputValue] = useState('');
    const [isReplying, setIsReplying] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const selectedChat = chats.find(c => c.id === selectedChatId);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [selectedChat?.messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || !selectedChat) return;

        const adminMessage: Message = {
            id: String(Date.now()),
            text: inputValue,
            sender: 'admin',
            timestamp: Date.now(),
        };

        const updatedChats = chats.map(chat => {
            if (chat.id === selectedChatId) {
                return {
                    ...chat,
                    messages: [...chat.messages, adminMessage],
                    lastMessagePreview: inputValue,
                };
            }
            return chat;
        });

        setChats(updatedChats);
        setInputValue('');
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <main className="container mx-auto p-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-3xl font-bold">Live Chat Management</h2>
                        <button onClick={onBack} className="flex items-center space-x-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            <ArrowLeftIcon className="w-5 h-5"/>
                            <span>Back to Dashboard</span>
                        </button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Respond to active customer conversations.</p>
                </div>

                <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-md h-[calc(100vh-250px)]">
                    {/* Left sidebar: Chat List */}
                    <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                            <h3 className="font-bold text-lg">Active Conversations</h3>
                        </div>
                        <ul className="overflow-y-auto flex-1">
                            {chats.map(chat => (
                                <li key={chat.id} onClick={() => setSelectedChatId(chat.id)} className={`p-4 cursor-pointer flex gap-4 items-center transition-colors ${selectedChatId === chat.id ? 'bg-blue-100 dark:bg-blue-900/50' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                                    <UserIcon className="w-10 h-10 text-gray-400 flex-shrink-0" />
                                    <div className="overflow-hidden">
                                        <p className="font-semibold text-gray-900 dark:text-white">{chat.customerName}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">re: {chat.propertyName}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 truncate">{chat.lastMessagePreview}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* Right side: Chat Window */}
                    <div className="w-2/3 flex flex-col">
                        {selectedChat ? (
                            <>
                                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                                    <h4 className="font-bold text-xl">{selectedChat.customerName}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Inquiring about: {selectedChat.propertyName}</p>
                                </div>
                                <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
                                    {selectedChat.messages.map((msg) => (
                                      <div key={msg.id} className={`flex my-2 ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`rounded-lg px-4 py-2 max-w-md ${msg.sender === 'admin' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>
                                          {msg.text}
                                        </div>
                                      </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-3 flex-shrink-0">
                                    <input
                                      type="text"
                                      value={inputValue}
                                      onChange={(e) => setInputValue(e.target.value)}
                                      placeholder="Type your reply..."
                                      className="flex-1 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                      disabled={isReplying}
                                    />
                                    <button type="submit" disabled={isReplying || !inputValue.trim()} className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                                        {isReplying ? <LoadingSpinner className="w-5 h-5"/> : <SendIcon className="w-5 h-5"/>}
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full text-center">
                                <div>
                                    <ChatIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto" />
                                    <p className="mt-4 text-gray-500 dark:text-gray-400">Select a conversation to start chatting.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LiveChatManagement;
