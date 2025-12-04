import React, { useState } from 'react';
import { FileText, FileSpreadsheet, Presentation, File, Download, Eye, X, ArrowLeft, FolderOpen } from 'lucide-react';
import { Button } from '../ui/Button';

// Sample data for Excel/CSV preview
const SAMPLE_EXCEL_DATA = [
    ['Timestamp', 'Sensor ID', 'Temperature (°C)', 'Pressure (bar)', 'Status'],
    ['2023-10-28 08:00', 'TEMP-01', '62.5', '12.3', 'Normal'],
    ['2023-10-28 08:15', 'TEMP-01', '63.2', '12.5', 'Normal'],
    ['2023-10-28 08:30', 'TEMP-01', '64.1', '12.4', 'Normal'],
    ['2023-10-28 08:45', 'TEMP-01', '65.8', '12.6', 'Warning'],
    ['2023-10-28 09:00', 'TEMP-01', '67.2', '12.8', 'Warning'],
    ['2023-10-28 09:15', 'TEMP-02', '58.3', '11.9', 'Normal'],
    ['2023-10-28 09:30', 'TEMP-02', '59.1', '12.0', 'Normal'],
    ['2023-10-28 09:45', 'TEMP-02', '60.5', '12.2', 'Normal'],
];

export function FileViewer({ files }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'preview'

    const getIcon = (type) => {
        switch (type) {
            case 'excel': return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
            case 'csv': return <FileSpreadsheet className="w-5 h-5 text-blue-600" />;
            case 'pdf': return <FileText className="w-5 h-5 text-red-600" />;
            case 'ppt': return <Presentation className="w-5 h-5 text-orange-600" />;
            default: return <File className="w-5 h-5 text-slate-500" />;
        }
    };

    const getFileExtension = (type) => {
        switch (type) {
            case 'excel': return '.xlsx';
            case 'csv': return '.csv';
            case 'pdf': return '.pdf';
            case 'ppt': return '.pptx';
            default: return '';
        }
    };

    const handleDownload = (file, e) => {
        e?.stopPropagation();
        // Create dummy file content based on type
        let content = '';
        let mimeType = 'text/plain';

        if (file.type === 'csv' || file.type === 'excel') {
            content = SAMPLE_EXCEL_DATA.map(row => row.join(',')).join('\n');
            mimeType = 'text/csv';
        } else if (file.type === 'pdf') {
            content = 'PDF Document Content - ' + file.name;
            mimeType = 'application/pdf';
        } else if (file.type === 'ppt') {
            content = 'PowerPoint Presentation - ' + file.name;
            mimeType = 'application/vnd.ms-powerpoint';
        }

        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleFileClick = (file) => {
        setSelectedFile(file);
        setViewMode('preview');
    };

    const handleBackToGrid = () => {
        setViewMode('grid');
        setSelectedFile(null);
    };

    // Group files by category
    const groupedFiles = files?.reduce((acc, file) => {
        const category = file.category || 'Uncategorized';
        if (!acc[category]) acc[category] = [];
        acc[category].push(file);
        return acc;
    }, {}) || {};

    const renderPreview = () => {
        if (!selectedFile) return null;

        let content;
        if (selectedFile.type === 'excel' || selectedFile.type === 'csv') {
            content = (
                <div className="w-full h-full overflow-auto bg-white p-4">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-700">Data Preview</h3>
                        <span className="text-xs text-slate-500">{SAMPLE_EXCEL_DATA.length - 1} rows × {SAMPLE_EXCEL_DATA[0].length} columns</span>
                    </div>
                    <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                        <table className="w-full text-xs">
                            <thead className="bg-slate-50 border-b-2 border-slate-200">
                                <tr>
                                    {SAMPLE_EXCEL_DATA[0].map((header, i) => (
                                        <th key={i} className="px-3 py-2 text-left font-bold text-slate-700 border-r border-slate-200 last:border-r-0">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SAMPLE_EXCEL_DATA.slice(1).map((row, rowIdx) => (
                                    <tr key={rowIdx} className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors">
                                        {row.map((cell, cellIdx) => (
                                            <td key={cellIdx} className="px-3 py-2 font-mono text-slate-600 border-r border-slate-100 last:border-r-0">
                                                {cellIdx === 4 ? (
                                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${cell === 'Normal' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                        }`}>
                                                        {cell}
                                                    </span>
                                                ) : cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-3 text-xs text-slate-500">
                        <span className="font-medium">Last updated:</span> {selectedFile.date}
                    </div>
                </div>
            );
        } else if (selectedFile.type === 'ppt') {
            content = (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 p-8">
                    <div className="aspect-video w-full max-w-2xl bg-white shadow-xl border-2 border-slate-200 rounded-lg overflow-hidden">
                        <div className="h-12 bg-gradient-to-r from-orange-600 to-orange-500 flex items-center px-6">
                            <Presentation className="w-5 h-5 text-white mr-2" />
                            <h2 className="text-white font-bold text-lg">Safety Protocol Training</h2>
                        </div>
                        <div className="p-8 flex flex-col items-center justify-center h-[calc(100%-3rem)]">
                            <h1 className="text-3xl font-bold text-slate-900 mb-6">Machine Safety Guidelines</h1>
                            <div className="space-y-3 w-full max-w-md">
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">1</div>
                                    <span>Emergency Stop Procedures</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">2</div>
                                    <span>Personal Protective Equipment</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">3</div>
                                    <span>Maintenance Protocols</span>
                                </div>
                            </div>
                            <div className="mt-8 text-xs text-slate-400 font-mono">SLIDE 1 / 12</div>
                        </div>
                    </div>
                </div>
            );
        } else {
            // PDF Preview
            content = (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 p-6">
                    <div className="bg-white shadow-xl border-2 border-slate-200 w-full max-w-2xl aspect-[1/1.4] p-8 flex flex-col rounded-lg">
                        <div className="border-b-2 border-slate-900 pb-3 mb-4 flex items-center gap-2">
                            <FileText className="w-6 h-6 text-red-600" />
                            <div>
                                <h1 className="text-xl font-bold text-slate-900">OPERATOR MANUAL</h1>
                                <p className="text-sm text-slate-600 mt-1">Version 2.0 • {selectedFile.date}</p>
                            </div>
                        </div>

                        <div className="space-y-3 flex-1">
                            <div>
                                <h2 className="text-lg font-bold text-slate-800 mb-2">1. Introduction</h2>
                                <div className="space-y-1">
                                    <div className="w-full h-2 bg-slate-200 rounded" />
                                    <div className="w-11/12 h-2 bg-slate-200 rounded" />
                                    <div className="w-10/12 h-2 bg-slate-200 rounded" />
                                </div>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-slate-800 mb-2">2. Specifications</h2>
                                <div className="space-y-1">
                                    <div className="w-full h-2 bg-slate-200 rounded" />
                                    <div className="w-9/12 h-2 bg-slate-200 rounded" />
                                </div>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-slate-800 mb-2">3. Operation</h2>
                                <div className="space-y-1">
                                    <div className="w-full h-2 bg-slate-200 rounded" />
                                    <div className="w-10/12 h-2 bg-slate-200 rounded" />
                                    <div className="w-11/12 h-2 bg-slate-200 rounded" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-slate-200 text-center text-xs text-slate-400 font-mono">
                            Page 1 of 24 • {selectedFile.name}
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="flex flex-col h-full bg-white overflow-hidden">
                {/* Preview Toolbar */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 gap-2 text-slate-600" onClick={handleBackToGrid}>
                            <ArrowLeft className="w-4 h-4" />
                            Back to Files
                        </Button>
                        <div className="w-px h-4 bg-slate-300 mx-2" />
                        {getIcon(selectedFile.type)}
                        <span className="text-sm font-medium text-slate-700">{selectedFile.name}</span>
                    </div>
                    <Button size="sm" variant="industrial" className="h-8 gap-2" onClick={(e) => handleDownload(selectedFile, e)}>
                        <Download className="w-3 h-3" />
                        Download
                    </Button>
                </div>
                {/* Preview Content */}
                <div className="flex-1 overflow-auto">
                    {content}
                </div>
            </div>
        );
    };

    if (!files || files.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-400">
                <p>No files available</p>
            </div>
        );
    }

    // Grid View
    if (viewMode === 'grid') {
        return (
            <div className="flex flex-col h-full bg-white overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-slate-500" />
                        <span className="text-sm font-medium text-slate-700">Documents & Files</span>
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                        {files.length} files available
                    </div>
                </div>

                {/* Grid Content */}
                <div className="flex-1 overflow-auto p-4 bg-slate-50/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Object.entries(groupedFiles).map(([category, items]) => (
                            <div key={category} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                                <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 font-semibold text-xs text-slate-700 uppercase tracking-wider flex justify-between items-center">
                                    {category}
                                    <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-[10px]">{items.length}</span>
                                </div>
                                <div className="divide-y divide-slate-50">
                                    {items.map((file, idx) => (
                                        <div
                                            key={idx}
                                            className="group px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
                                            onClick={() => handleFileClick(file)}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="flex-shrink-0">{getIcon(file.type)}</div>
                                                <div className="flex flex-col min-w-0">
                                                    <span className="text-xs font-medium text-slate-700 truncate group-hover:text-blue-600 transition-colors" title={file.name}>{file.name}</span>
                                                    <span className="text-[10px] text-slate-400 font-mono">{file.size} • {file.date}</span>
                                                </div>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="h-6 w-6 p-0 text-slate-400 hover:text-slate-600"
                                                onClick={(e) => handleDownload(file, e)}
                                                title="Download"
                                            >
                                                <Download className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-500 flex justify-between">
                    <span className="font-medium">Showing {files.length} files in {Object.keys(groupedFiles).length} categories</span>
                    <span className="font-mono">Last synced: Just now</span>
                </div>
            </div>
        );
    }

    return renderPreview();
}
