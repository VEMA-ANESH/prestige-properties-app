import React from 'react';
import { CloseIcon, FileTextIcon, FileLockIcon } from './icons';
import { useAppData } from '../contexts/AppDataContext';
import { PropertyDocuments, UploadingFile } from './PropertyDocumentsModal';

const DocumentList: React.FC<{title: string, icon: React.ReactNode, files: UploadingFile[]}> = ({title, icon, files}) => {
    if (files.length === 0) return null;
    return (
        <div>
            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800 dark:text-gray-200">
                {icon}
                {title}
            </h4>
            <ul className="space-y-2">
                {files.map(item => (
                    <li key={item.id} className="bg-gray-100 dark:bg-gray-700/50 p-3 rounded-md flex items-center gap-3">
                         <div className="flex-shrink-0 w-6 h-6">{icon}</div>
                         <p className="font-medium text-gray-800 dark:text-gray-200">{item.file.name}</p>
                         <a href="#" onClick={(e) => e.preventDefault()} className="ml-auto text-sm text-blue-600 dark:text-blue-400 hover:underline">View</a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const MyDocumentsModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { documentStore } = useAppData();

    // Aggregate all documents from the store
    const allDocuments: Record<string, PropertyDocuments> = Object.entries(documentStore).reduce((acc, [propertyId, docs]) => {
        if(docs.agreements.length > 0 || docs.bonds.length > 0) {
            acc[propertyId] = docs;
        }
        return acc;
    }, {} as Record<string, PropertyDocuments>);

    const { properties } = useAppData();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
                 <header className="p-4 border-b dark:border-gray-700 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Documents</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white" aria-label="Close">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-6 flex-1 overflow-y-auto space-y-8">
                    {Object.keys(allDocuments).length === 0 ? (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-16">No documents have been shared with you yet.</p>
                    ) : (
                        Object.entries(allDocuments).map(([propertyId, docs]) => {
                            const property = properties.find(p => p.id === propertyId);
                            return (
                                <div key={propertyId} className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                                    <h3 className="text-xl font-bold mb-4">{property?.name || 'Unknown Property'}</h3>
                                    <div className="space-y-4">
                                        <DocumentList title="Property Agreements" icon={<FileTextIcon className="w-5 h-5" />} files={docs.agreements} />
                                        <DocumentList title="Bond Documents" icon={<FileLockIcon className="w-5 h-5" />} files={docs.bonds} />
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
                 <footer className="p-4 border-t dark:border-gray-700 flex-shrink-0 text-right">
                    <button onClick={onClose} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">
                        Close
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default MyDocumentsModal;
