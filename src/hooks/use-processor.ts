import { useState, useCallback } from 'react';

export interface ProcessedImage {
    id: string;
    originalFile: File;
    originalUrl: string;
    processedUrl: string | null;
    status: 'queued' | 'processing' | 'done' | 'error';
    error?: string;
}

export function useProcessor() {
    const [queue, setQueue] = useState<ProcessedImage[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const AddFiles = useCallback((files: File[]) => {
        const newItems: ProcessedImage[] = files.map((file) => ({
            id: Math.random().toString(36).substring(7),
            originalFile: file,
            originalUrl: URL.createObjectURL(file),
            processedUrl: null,
            status: 'queued',
        }));

        setQueue((prev) => [...prev, ...newItems]);
        processQueue([...queue, ...newItems]);
    }, [queue]);

    const processQueue = async (currentQueue: ProcessedImage[]) => {
        if (isProcessing) return;
        setIsProcessing(true);

        const queuedItems = currentQueue.filter(item => item.status === 'queued');

        for (const item of queuedItems) {
            // Update status to processing
            setQueue(prev => prev.map(p => p.id === item.id ? { ...p, status: 'processing' } : p));

            try {
                // Dynamic import to avoid SSR issues
                const { removeBackground } = await import("@imgly/background-removal");

                const blob = await removeBackground(item.originalFile, {
                    progress: (key: string, current: number, total: number) => {
                        // progress callback
                    }
                });

                const processedUrl = URL.createObjectURL(blob);

                setQueue(prev => prev.map(p => p.id === item.id ? {
                    ...p,
                    status: 'done',
                    processedUrl
                } : p));

            } catch (error) {
                console.error("Processing failed", error);
                setQueue(prev => prev.map(p => p.id === item.id ? {
                    ...p,
                    status: 'error',
                    error: 'Failed to process image'
                } : p));
            }
        }

        setIsProcessing(false);
    };

    return {
        queue,
        AddFiles,
        isProcessing
    };
}
