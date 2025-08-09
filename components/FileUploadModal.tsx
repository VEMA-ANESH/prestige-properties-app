import React, { useState, useCallback, useEffect, useRef } from 'react';
import { CloseIcon, DocumentIcon, CheckCircleIcon } from './icons';

interface UploadingFile {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'complete';
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const FileUploadModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [files, setFiles] = useState<UploadingFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFiles = useCallback((incomingFiles: FileList | null) => {
        if (!incomingFiles) return;
        const newFiles: UploadingFile[] = Array.from(incomingFiles).map(file => ({
            id: `${file.name}-${Date.now()}`,
            file,
            progress: 0,
            status: 'uploading',
        }));
        setFiles(prev => [...prev, ...newFiles]);
    }, []);

    useEffect(() => {
        const uploadingFiles = files.filter(f => f.status === 'uploading' && f.progress < 100);

        if (uploadingFiles.length > 0) {
            const interval = setInterval(() => {
                setFiles(currentFiles =>
                    currentFiles.map(f => {
                        if (f.status === 'uploading' && f.progress < 100) {
                            const newProgress = Math.min(f.progress + Math.random() * 20, 100);
                            return {
                                ...f,
                                progress: newProgress,
                                status: newProgress === 100 ? 'complete' : 'uploading',
                            };
                        }
                        return f;
                    })
                );
            }, 200);

            return () => clearInterval(interval);
        }
    }, [files]);
    
    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col">
                <header className="p-4 border-b dark:border-gray-700 flex justify-between items-center flex-shrink-0">
                    <h2 id="file-upload-title" className="text-2xl font-bold text-gray-900 dark:text-white">File Database & Upload</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white" aria-label="Close">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-6 flex-1 overflow-y-auto">
                    <div
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={handleBrowseClick}
                        role="button"
                        tabIndex={0}
                        className={`border-4 border-dashed rounded-lg p-10 text-center cursor-pointer transition-colors
                            ${isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'}`}
                    >
                        <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" aria-hidden="true" />
                        <p className="text-gray-500 dark:text-gray-400">Drag & drop files here, or click to browse.</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">This is a simulated upload environment.</p>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
                        <div className="space-y-3">
                            {files.length === 0 ? (
                                <p className="text-gray-500 dark:text-gray-400 text-center py-4">No files uploaded yet.</p>
                            ) : (
                                <ul className="space-y-3">
                                    {files.map(item => (
                                    <li key={item.id} className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg flex items-center gap-4">
                                        {item.status === 'complete' ? (
                                            <CheckCircleIcon className="w-8 h-8 text-green-500 flex-shrink-0" aria-label="Upload complete" />
                                        ) : (
                                            <DocumentIcon className="w-8 h-8 text-gray-500 flex-shrink-0" />
                                        )}
                                        <div className="flex-grow overflow-hidden">
                                            <p className="font-semibold truncate text-gray-800 dark:text-gray-200">{item.file.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{formatBytes(item.file.size)}</p>
                                        </div>
                                        <div className="w-48 flex-shrink-0">
                                            {item.status === 'uploading' ? (
                                                <div role="status" aria-label={`Uploading ${item.file.name}`}>
                                                    <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5">
                                                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${item.progress}%` }} aria-valuenow={item.progress} aria-valuemin={0} aria-valuemax={100}></div>
                                                    </div>
                                                    <p className="text-sm text-right text-gray-600 dark:text-gray-300">{Math.round(item.progress)}%</p>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-green-600 dark:text-green-400 font-semibold text-right">Complete</p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FileUploadModal;