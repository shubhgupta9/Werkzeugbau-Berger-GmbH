import React from 'react';
import { ZoomIn, ZoomOut, Download, FileText } from 'lucide-react';
import { Button } from '../ui/Button';

export function BlueprintViewer({ filename }) {
    const handleDownload = () => {
        alert(`Downloading ${filename}...`);
    };

    return (
        <div className="flex flex-col h-full border border-slate-200 rounded-lg bg-white overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">{filename}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ZoomOut className="w-4 h-4" />
                    </Button>
                    <span className="text-xs font-mono text-slate-500">100%</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ZoomIn className="w-4 h-4" />
                    </Button>
                    <div className="w-px h-4 bg-slate-200 mx-2" />
                    <Button size="sm" variant="outline" className="h-8 gap-2" onClick={handleDownload}>
                        <Download className="w-3 h-3" />
                        Download PDF
                    </Button>
                </div>
            </div>

            {/* Content Area (Simulated PDF) */}
            <div className="flex-1 bg-slate-100 p-8 overflow-auto flex items-center justify-center">
                <div className="bg-white shadow-lg border border-slate-200 w-full max-w-3xl aspect-[1.414] relative p-8">
                    {/* Simulated Blueprint Content */}
                    <div className="w-full h-full border-2 border-slate-900 p-4 flex flex-col">
                        <div className="border-b-2 border-slate-900 pb-4 mb-4 flex justify-between items-end">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 uppercase">Assembly View</h1>
                                <p className="text-xs font-mono text-slate-500">SCALE 1:50 | REV A</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-mono text-slate-500">SHEET 1 OF 4</p>
                            </div>
                        </div>

                        <div className="flex-1 border border-dashed border-slate-300 flex items-center justify-center relative">
                            <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none">
                                {Array.from({ length: 144 }).map((_, i) => (
                                    <div key={i} className="border-[0.5px] border-slate-100" />
                                ))}
                            </div>
                            {/* Placeholder for actual drawing */}
                            <svg viewBox="0 0 200 100" className="w-3/4 h-3/4 text-slate-800 opacity-80">
                                <path d="M20,50 L180,50" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
                                <rect x="50" y="20" width="100" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
                                <circle cx="100" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
                                <line x1="100" y1="20" x2="100" y2="80" stroke="currentColor" strokeWidth="0.5" />
                                <line x1="50" y1="50" x2="150" y2="50" stroke="currentColor" strokeWidth="0.5" />
                            </svg>
                        </div>

                        <div className="mt-4 pt-4 border-t-2 border-slate-900 grid grid-cols-4 gap-4 text-[10px] font-mono">
                            <div>
                                <span className="block text-slate-400">DRAWN BY</span>
                                <span className="font-bold">A. ENGINEER</span>
                            </div>
                            <div>
                                <span className="block text-slate-400">CHECKED BY</span>
                                <span className="font-bold">B. MANAGER</span>
                            </div>
                            <div>
                                <span className="block text-slate-400">DATE</span>
                                <span className="font-bold">2023-10-27</span>
                            </div>
                            <div>
                                <span className="block text-slate-400">PROJECT</span>
                                <span className="font-bold">{filename.split('.')[0]}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
