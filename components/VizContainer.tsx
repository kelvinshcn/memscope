'use client';

import { useEffect, useRef, useState } from 'react';

import { initMemoryViz } from '../utils/MemoryViz';

interface VizContainerProps {
    initialFiles?: { name: string; url: string }[];
}

export default function VizContainer({ initialFiles = [] }: VizContainerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const initialized = useRef(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const apiRef = useRef<any>(null);

    useEffect(() => {
        if (containerRef.current && !initialized.current) {
            initialized.current = true;
            console.log('Initializing MemoryViz');
            const api = initMemoryViz(containerRef.current);
            apiRef.current = api;

            if (initialFiles.length > 0) {
                api.add_remote_files(initialFiles);
            }
        }
    }, [initialFiles]);

    const loadExample = () => {
        if (apiRef.current) {
            // Assume the example file is at /examples/mem_demo.pickle
            // We need to prepend the basePath manually since this is a fetch outside of Next.js routing
            const basePath = '/memscope';
            apiRef.current.add_remote_files([{ name: 'Example (mem_demo.pickle)', url: `${basePath}/examples/mem_demo.pickle` }]);
        }
    };

    return (
        <div className="flex flex-col h-full w-full">
            <div className="p-2 bg-gray-100 border-b flex gap-4 items-center">
                <span className="text-sm font-semibold text-gray-700">Controls:</span>
                <button
                    onClick={loadExample}
                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                >
                    Load Example
                </button>
                <span className="text-xs text-gray-500 ml-auto">
                    Supported files: Pickle snapshots from PyTorch
                </span>
            </div>
            <div
                ref={containerRef}
                className="flex-grow overflow-hidden relative"
                style={{ minHeight: '600px' }}
            />
        </div>
    );
}
