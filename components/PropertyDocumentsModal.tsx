import React, { useState, useCallback, useEffect, useRef, ReactNode } from 'react';
import { CloseIcon, CheckCircleIcon, FileTextIcon, FileLockIcon } from './icons';
import { Property } from '../types';
import { useNotification } from '../contexts/NotificationContext';

export interface UploadingFile {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'complete';
}

export interface PropertyDocuments {
    agreements: UploadingFile[];
    bonds: UploadingFile[];
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

interface DocumentSectionProps {
    title: string;
    icon: ReactNode;
    files: UploadingFile[];
    onFilesAdded: (files: FileList) => void;
}

const DocumentSection: React.FC<DocumentSectionProps> = ({ title, icon, files, onFilesAdded }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); };
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        onFilesAdded(e.dataTransfer.files);
    };

    const handleBrowseClick = () => fileInputRef.current?.click();
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => onFilesAdded(e.target.files!);

    return (
        <div className="bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800 dark:text-gray-200">
                {icon}
                {title}
            </h4>
             <div
                onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop}
                onClick={handleBrowseClick} role="button" tabIndex={0}
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'}`}
            >
                <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                <p className="text-gray-500 dark:text-gray-400">Drag & drop files, or click to browse.</p>
            </div>
            <ul className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                {files.map(item => (
                    <li key={item.id} className="bg-white dark:bg-gray-800 p-2 rounded-md flex items-center gap-3">
                        {item.status === 'complete' ? <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0"/> : <div className="w-6 h-6">{icon}</div>}
                        <div className="flex-grow overflow-hidden">
                            <p className="font-medium truncate text-sm text-gray-800 dark:text-gray-200">{item.file.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatBytes(item.file.size)}</p>
                        </div>
                        {item.status === 'uploading' && (
                            <div className="w-28 flex-shrink-0">
                                <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-1.5"><div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${item.progress}%` }}></div></div>
                                <p className="text-xs text-right text-gray-600 dark:text-gray-300">{Math.round(item.progress)}%</p>
                            </div>
                        )}
                         {item.status === 'complete' && <p className="text-xs text-green-500 font-semibold">Complete</p>}
                    </li>
                ))}
            </ul>
        </div>
    );
};


interface PropertyDocumentsModalProps {
    property: Property;
    documents: PropertyDocuments;
    onUpdate: (documents: PropertyDocuments) => void;
    onClose: () => void;
}

const PropertyDocumentsModal: React.FC<PropertyDocumentsModalProps> = ({ property, documents, onUpdate, onClose }) => {
    const { addNotification } = useNotification();
    
    const addNewFiles = (incomingFiles: FileList, type: 'agreements' | 'bonds') => {
        const newUploads: UploadingFile[] = Array.from(incomingFiles).map(file => ({
            id: `${file.name}-${Date.now()}`,
            file,
            progress: 0,
            status: 'uploading',
        }));
        onUpdate({ ...documents, [type]: [...documents[type], ...newUploads] });
    };
    
    useEffect(() => {
        const hasUploadingFiles = documents.agreements.some(f => f.status === 'uploading') || documents.bonds.some(f => f.status === 'uploading');
        if (!hasUploadingFiles) return;

        const interval = setInterval(() => {
            const processFiles = (files: UploadingFile[]): UploadingFile[] => {
                return files.map(file => {
                    if (file.status === 'uploading' && file.progress < 100) {
                        const newProgress = Math.min(file.progress + Math.random() * 25, 100);
                        if (newProgress >= 100) {
                            addNotification({ message: `"${file.file.name}" uploaded successfully.`, type: 'success' });
                            return { ...file, progress: 100, status: 'complete' };
                        }
                        return { ...file, progress: newProgress, status: 'uploading' };
                    }
                    return file;
                });
            };
            
            const updatedAgreements = processFiles(documents.agreements);
            const updatedBonds = processFiles(documents.bonds);

            if (JSON.stringify({agreements: updatedAgreements, bonds: updatedBonds}) !== JSON.stringify(documents)) {
                 onUpdate({ agreements: updatedAgreements, bonds: updatedBonds });
            }
        }, 250);

        return () => clearInterval(interval);
    }, [documents, onUpdate, addNotification]);


    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
                 <header className="p-4 border-b dark:border-gray-700 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Documents</h2>
                        <p className="text-gray-600 dark:text-gray-400">For: {property.name}</p>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white" aria-label="Close">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-6 flex-1 overflow-y-auto space-y-6">
                    <p className="text-sm text-center text-gray-500 dark:text-gray-400">This is a simulated file management system. Uploaded files are not permanently stored.</p>
                    <DocumentSection 
                        title="Property Agreements" 
                        icon={<FileTextIcon className="w-5 h-5" />} 
                        files={documents.agreements}
                        onFilesAdded={(files) => addNewFiles(files, 'agreements')}
                    />
                     <DocumentSection 
                        title="Bond Documents" 
                        icon={<FileLockIcon className="w-5 h-5" />} 
                        files={documents.bonds}
                        onFilesAdded={(files) => addNewFiles(files, 'bonds')}
                    />
                </div>
                 <footer className="p-4 border-t dark:border-gray-700 flex-shrink-0 text-right">
                    <button onClick={onClose} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">
                        Done
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default PropertyDocumentsModal;