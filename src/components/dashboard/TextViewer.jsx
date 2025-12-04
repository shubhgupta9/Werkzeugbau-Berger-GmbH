import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Button } from '../ui/Button';

export function TextViewer({ content, title }) {
    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "notes.txt";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="flex flex-col h-full border border-slate-200 rounded-lg bg-white overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">{title || "Notes.txt"}</span>
                </div>
                <Button size="sm" variant="outline" className="h-8 gap-2" onClick={handleDownload}>
                    <Download className="w-3 h-3" />
                    Download TXT
                </Button>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-white p-6 overflow-auto">
                <div className="prose prose-slate prose-sm max-w-none font-mono whitespace-pre-wrap">
                    {content}
                </div>
            </div>
        </div>
    );
}
